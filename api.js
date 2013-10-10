var db = require("./lib/db.js");
var qs = require('querystring');
var Session = require("./session");
var Url = require('url');
var Mongo = require("mongodb");

var API_ROOT = "/api/"
var objToExport = {};

function flattenObject (obj) {
    var toReturn = {};

    for (var key in obj) {
        if (!obj.hasOwnProperty(key)) {
             continue;
        }

        if (typeof obj[key] === 'object' && !(obj[key] instanceof Array)) {
            var flatObject = flattenObject(obj[key]);
            for (var x in flatObject) {
                if (!flatObject.hasOwnProperty(x)) {
                     continue;
                }

                toReturn[key + '.' + x] = flatObject[x];
            }
        } else {
            toReturn[key] = obj[key];
        }
    }
    return toReturn;
};

/*@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
 *@                    USER ACCOUTNS                    @
 *@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
 */

/*
 *  Register a new user
 *  An post request must be made to /api/register with the following form data:
 *   - email
 *   - password
 *   - passowrdRepeat
 * */
objToExport[API_ROOT + "register/"] = function (req, res) {

    /*
     *  {
     *      email:              "email",
     *      password:           "...",
     *      passwordRepeat:     "..."
     *  }
     *
     * */
    getFormData(req, function (err, formData) {
        // handle errors
        if (err) { return sendResponse(req, res, err, 400); }

        // password don't match
        if (formData.password !== formData.passwordRepeat) {
            return sendResponse(req, res, "Passwords don't match.", 400);
        }

        // prepare the document to insert
        var userToInsert = {
            email:      formData["email"],
            password:   formData["password"]
        };

        // verify email and password
        if (isRequired(userToInsert.email) || isRequired(userToInsert.password)) {
            return sendResponse(req, res, "Provide your email address or password.", 400);
        }

        // TODO Email address validation
        // search for already registered users with this email address
        db.find({ q: { email: userToInsert.email }, db: "users" }, function (err, data) {

            // handle error
            if (err) { return sendResponse(req, res, err, 400); }

            // found at least one user
            if (data.length) { return sendResponse(req, res, "This email address is already registered.", 400); }

            // no users found, so add the new user
            db.insert({ d: userToInsert, db: "users"}, function (err, data) {

                // handle errors
                if (err) { return sendResponse(req, res, err, 400); }
                if (!data) { return sendResponse(req, res, "Something went wrong. Try again.", 400); }

                // and send response
                sendResponse(req, res, {
                    "output": "Successfully registered.",
                    "data": data
                });
            });
        });
    });
};

/*
 *  Login the user
 *  An post request must be made to /api/login with the following form data:
 *   - email
 *   - password
 * */
objToExport[API_ROOT + "login/"] = function (req, res) {

    /*
     *  {
     *      email:      "email",
     *      password:   "..."
     *  }
     *
     * */
    getFormData(req, function (err, formData) {
        // handle errors
        if (err) { return sendResponse(req, res, err, 400); }

        // prepare the query
        var query = {
            email:      formData["email"],
            password:   formData["password"]
        };

        // verify email and password
        if (isRequired(query.email) || isRequired(query.password)) {
            return sendResponse(req, res, "Provide your email address or password.", 400);
        }

        // search for registered users with this email address and password
        db.find({ q: query, db: "users" }, function (err, user) {

            // handle error
            if (err) { return sendResponse(req, res, err, 400); }

            // found at least one user
            if (!user || !user.length) { return sendResponse(req, res, "Incorrect credentials", 400); }

            // user will be first element from array
            user = user[0];

            // delete _id
            delete user._id;

            // and send success response
            Session.start(req, res, user, function (err, sData) {

                // handle error
                if (err) { return sendResponse(req, res, err, 400); }

                // and send response
                sendResponse(req, res, {
                    output: "Sucessfully logged in.",
                    data: sData
                });
            });
        });
    });
};

/*
 *  Get the user info
 *  A get request must be made to /api/logout with the following form data
 * */
objToExport[API_ROOT + "userInfo/"] = function (req, res) {
    Session.getSession(req, res, function (err, data) {
        // handle error
        if (err) { return sendResponse(req, res, err, 400); }
        if (!data) { return sendResponse(req, res, "No logged user was found.", 400); }

        // send response
        sendResponse(req, res, data);
    });
};

/*
 *  Get the user info
 *  A get request must be made to /api/logout with the following form data
 * */
objToExport[API_ROOT + "embed/"] = function (req, res) {
    /*
     *  {
     *      ...
     *  }
     *
     * */
    getFormData(req, function (err, formData) {

        // handle error
        if (err) { return sendResponse(req, res, err, 400); }
        if (!formData.id) { return sendResponse(req, res, "Please provide a form id.", 400); }

        try {
            formData.id = Mongo.ObjectID(formData.id);
        } catch (e) {
            return sendResponse(req, res, e.message, 400);
        }

        var query = {
            _id: formData.id
        };

        db.find({ q: query, db: "sites" }, function (err, data) {
            // handle error
            if (err) { return sendResponse(req, res, err, 400); }

            var site = data[0];

            // TODO How can we really check if the user is hacking us?
            if (site.security.origins.indexOf(req.headers.referer) === -1 && CONFIG.acceptAllOrigins === false) {
                return sendResponse(req, res, "Origin not specified in the list of origins.", 400);
            }

            // generate the html
            var html = site.form.html  + "<style>" + site.form.css + "</style>";

            // and send response
            sendResponse(req, res, html, 200, "text/html", true);
        });
    });
};

/*
 *  Logout the user
 *  A get request must be made to /api/logout
 * */
objToExport[API_ROOT + "logout/"] = function (req, res) {
    Session.end(req, res, function (err, data) {
        // handle error
        if (err) { return sendResponse(req, res, err, 400); }
        // send response
        sendResponse(req, res, data);
    });
};

/*@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
 *@                     USER SITES                      @
 *@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
 */

/*
 * Selects from database the site documents that match to the
 * query sent in req.body
 *
 * Authored post request to /api/getSites with the following form data:
 *  - flat: true/false
 * */
objToExport[API_ROOT + "getSites/"] = function (req, res) {

    // get form data
    getFormData(req, res, function (err, formBody) {

        // get session
        Session.getSession(req, res, function (err, data) {

            // handle errors
            if (err) { return sendResponse(req, res, err, 400); }
            if (!data) { return sendResponse(req, res, "Please login.", 400); }

            // build the query
            var query = {
                owner: data.email
            };

            // and make the database request
            db.find({ q: query, db: "sites" }, function (err, data) {

                // flat obj if flat is true
                if (formBody.flat) {
                    for (var i = 0; i < data.length; ++i) {
                        data[i]._id = data[i]._id.toString();
                        data[i] = flattenObject(data[i]);
                    }
                }

                // and send response
                sendResponse(req, res, err ? err : {output: "Your sites", data: data});
            });
        });
    });
};

/*
 *  Inserts a new site document in the database
 *  Authored request to /api/insertSite with the following form data:
 *
 *  +-----------------------------------+------------+----------+
 *  | FIELD                             | VALIDATION | REQUIRED |
 *  +-----------------------------------+------------+----------+
 *  | - basic.label                     | STRING     | TRUE     |
 *  | - basic.description               | STRING     | FALSE    |
 *  | - emailSettings.to                | JSON       | TRUE     |
 *  | - emailSettings.mandrill.apiKey   | STRING     | TRUE     |
 *  | - emailSettings.mandrill.clientId | STRING     | TRUE     |
 *  | - form.fields                     | JSON       | TRUE     |
 *  | - security.origins                | JSON       | TRUE     |
 *  +-----------------------------------+------------+----------+
 * */
objToExport[API_ROOT + "insertSite/"] = function (req, res) {

    // auth
    Session.getSession(req, res, function (err, data) {

        if (err) { return sendResponse(req, res, err, 400); }
        if (!data) { return sendResponse(req, res, "Please login.", 400); }

        getFormData(req, res, function (err, body) {
            // TODO Handle error
            if (err || !body) { return sendResponse(req, res, err || body); }

            var siteToInsert = {
                // object
                basic: {
                    // string
                    label:            body["basic.label"],
                    // string (optional)
                    description:      body["basic.description"]
                },
                // object
                emailSettings: {
                    // array in the following format
                    // [ {name: "...", email: "email"} ]
                    to:               body["emailSettings.to"],
                    // object
                    mandrill: {
                        // string
                        apiKey:       body["emailSettings.mandrill.apiKey"],
                        // string
                        clientId:     body["emailSettings.mandrill.clientId"]
                    }
                },
                // object
                form: {
                    // string
                    html:               body["form.html"],
                    // string
                    css:                body["form.css"]
                },
                // object
                security: {
                    // array of strings
                    origins:          body["security.origins"]
                },
                // --------- GENERATED DATA ---------
                // owner
                owner: data.email,
                // created
                created: new Date().toString()
            };

            var required = [
                "basic.label",
                "emailSettings.to",
                "emailSettings.mandrill.apiKey",
                "emailSettings.mandrill.clientId",
                "form.html",
                "form.css",
                "security.origins"
            ];

            // verify the required fields
            for (var i = 0; i < required.length; ++i) {
                if (isRequired(findValue(siteToInsert, required[i]))) {
                    return sendResponse(req, res, required[i] + " is required.", 400);
                }
            }

            // parse JSON object/arrays
            // emailSettings.to
            try {
                siteToInsert.emailSettings.to = JSON.parse(siteToInsert.emailSettings.to);
            } catch (e) { return sendResponse(req, res, "Error parsing emailSettings.to: " + e.message, 400); }
            // security.origins
            try {
                siteToInsert.security.origins= JSON.parse(siteToInsert.security.origins);
            } catch (e) { return sendResponse(req, res, "Error parsing security.origins: " + e.message, 400); }

            // and insert the new site
            db.insert({ d: siteToInsert, db: "sites" }, function (err, data) {
                sendResponse(req, res, err ? err : {output: "Successfully inserted a new site.", data: data}, err ? 400 : 200);
            });
        });
    });
};

module.exports = objToExport;

/*
 *  Send response to the client
 * */
function sendResponse (req, res, content, status, contentType, force) {

    // if not provided, status is 200
    status = status || 200;

    contentType = contentType || "application/json";

    // set headers and status code
    res.writeHead(status, {"Content-Type": contentType});

    // handle mongo errors
    if (content instanceof Error) {
        content = content.message;
    }

    var response = (content || {}).constructor === Object ? content : {};
    if (typeof content === "string") {
        response.output = content;
        if (status !== 200) {
            response.error = content;
            delete response.output;
        }
    }

    if (force) {
        res.end(content);
        return;
    }

    // TODO Simulate a timeout
    setTimeout(function () {
        res.end(JSON.stringify(response, null, 4));
    }, 1000);
}

/*
 *  Returns the form data
 *
 * */
function getFormData(request, response, callback) {

    if (typeof response === "function") {
        callback = response;
    }

    // the request method must be 'POST'
    if (request.method == 'POST') {

        var body = '';

        // on data
        request.on('data', function (data) {
            // add data to body
            body += data;
            // 1e6 === 1 * Math.pow(10, 6) === 1 * 1000000 ~~~ 1MB
            if (body.length > 1e6) {
                // FLOOD ATTACK OR FAULTY CLIENT, NUKE REQUEST
                request.connection.destroy();
            }
        });

        // and on end
        request.on('end', function () {
            // parse body
            var POST = qs.parse(body);
            // and callback it!
            callback(undefined, POST);
        });
        return;
    }

    // if it's  a get request, maybe we have some query data
    var queryData = Url.parse(request.url, true).query;

    // if not post, callback undefined
    callback(null, queryData);
}

/*
 *  Returns true if the validation is NOT passed
 *  and false if the validation IS passed
 * */
function isRequired (value) {
    if (["", undefined].indexOf(value) > -1) {
        return true;
    }
    return false;
}

/*
 *  Finds value in object using dot notation
 *
 * */
function findValue (parent, dotNot) {

    if (!dotNot) return undefined;

    var splits = dotNot.split(".");
    var value;

    for (var i = 0; i < splits.length; i++) {
        value = parent[splits[i]];
        if (value === undefined) return undefined;
        if (typeof value === "object") parent = value;
    }

    return value;
}
