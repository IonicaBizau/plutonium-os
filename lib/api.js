var db = require("./db.js");
var qs = require('querystring');
var Session = require("./session");
var Url = require('url');
var Mongo = require("mongodb");
var Util = require("./util");
var Validators = require("./validators");
var Email       = require("./email");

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
        if (err) { return Util.sendResponse(req, res, err, 400); }

        // password don't match
        if (formData.password !== formData.passwordRepeat) {
            return Util.sendResponse(req, res, "Passwords don't match.", 400);
        }

        // prepare the document to insert
        var userToInsert = {
            email:      formData["email"],
            password:   formData["password"]
        };

        // verify email and password
        if (Util.isRequired(userToInsert.email) || Util.isRequired(userToInsert.password)) {
            return Util.sendResponse(req, res, "Provide your email address or password.", 400);
        }

        // TODO Email address validation
        // search for already registered users with this email address
        db.find({ q: { email: userToInsert.email }, db: "users" }, function (err, data) {

            // handle error
            if (err) { return Util.sendResponse(req, res, err, 400); }

            // found at least one user
            if (data.length) { return Util.sendResponse(req, res, "This email address is already registered.", 400); }

            // no users found, so add the new user
            db.insert({ d: userToInsert, db: "users"}, function (err, data) {

                // handle errors
                if (err) { return Util.sendResponse(req, res, err, 400); }
                if (!data) { return Util.sendResponse(req, res, "Something went wrong. Try again.", 400); }

                // and send response
                Util.sendResponse(req, res, {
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
        if (err) { return Util.sendResponse(req, res, err, 400); }

        // prepare the query
        var query = {
            email:      formData["email"],
            password:   formData["password"]
        };

        // verify email and password
        if (Util.isRequired(query.email) || Util.isRequired(query.password)) {
            return Util.sendResponse(req, res, "Provide your email address or password.", 400);
        }

        // search for registered users with this email address and password
        db.find({ q: query, db: "users" }, function (err, user) {

            // handle error
            if (err) { return Util.sendResponse(req, res, err, 400); }

            // found at least one user
            if (!user || !user.length) { return Util.sendResponse(req, res, "Incorrect credentials", 400); }

            // user will be first element from array
            user = user[0];

            // delete _id
            delete user._id;

            // and send success response
            Session.start(req, res, user, function (err, sData) {

                // handle error
                if (err) { return Util.sendResponse(req, res, err, 400); }

                // and send response
                Util.sendResponse(req, res, {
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
        if (err) { return Util.sendResponse(req, res, err, 400); }
        if (!data) { return Util.sendResponse(req, res, "No logged user was found.", 400); }

        // send response
        Util.sendResponse(req, res, data);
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
        if (err) { return Util.sendResponse(req, res, err, 400); }
        if (!formData.id) { return Util.sendResponse(req, res, "Please provide a form id.", 400); }

        try {
            formData.id = Mongo.ObjectID(formData.id);
        } catch (e) {
            return Util.sendResponse(req, res, e.message, 400);
        }

        var query = {
            _id: formData.id
        };

        db.find({ q: query, db: "sites" }, function (err, data) {
            // handle error
            if (err) { return Util.sendResponse(req, res, err, 400); }

            // check for data
            if (!data || !data.length) { return Util.sendResponse(req, res, "No contact form found with this id.", 400); }

            // get first site
            var site = data[0];

            // TODO How can we really check if the user is hacking us?
            if (site.security.origins.indexOf(req.headers.referer) === -1 && CONFIG.acceptAllOrigins === false) {
                return Util.sendResponse(req, res, "Origin not specified in the list of origins.", 400);
            }

            // TODO Set this on the client side?
            var SAMPLE_HTML =
                "<html>\n" +
                    "<head>\n" +
                        "<meta charset=\"utf-8\">\n" +
                        "__STYLE__\n" +
                        "__SCRIPT__\n" +
                    "</head>\n" +
                    "<body>\n" +
                        "__HTML__\n" +
                    "</body>\n" +
                "</html>";

            // generate the html
            var html = SAMPLE_HTML;
            html = html.replace("__HTML__", site.form.html)
                       .replace("__STYLE__","<style>" + site.form.css + "</style>")
                       // TODO Use jQuery CDN
                       .replace("__SCRIPT__", "<script src='/js/jquery.min.js'></script><script src='/js/util.js'></script><script src='/js/api.js'></script>");

            // and send response
            Util.sendResponse(req, res, html, 200, "text/html", true);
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
        if (err) { return Util.sendResponse(req, res, err, 400); }
        // send response
        Util.sendResponse(req, res, data);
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
            if (err) { return Util.sendResponse(req, res, err, 400); }
            if (!data) { return Util.sendResponse(req, res, "Please login.", 400); }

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
                Util.sendResponse(req, res, err ? err : {output: "Your sites", data: data});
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

        // handle error
        if (err) { return Util.sendResponse(req, res, err, 400); }

        // handle undefined data
        if (!data) { return Util.sendResponse(req, res, "Please login.", 400); }

        getFormData(req, res, function (err, body) {

            // handle error
            if (err || !body) { return Util.sendResponse(req, res, err || body); }

            // validate data
            Validators.validateSite(data, body, function (err, siteToInsert) {

                // handle error
                if (err) { return Util.sendResponse(req, res, err, 400); }

                // and insert the new site
                db.insert({ d: siteToInsert, db: "sites" }, function (err, data) {

                    // handle error
                    if (err) { return Util.sendResponse(req, res, err, 400); }

                    // send response
                    Util.sendResponse(req, res, err ? err : {output: "Successfully inserted a new site.", data: data}, err ? 400 : 200);
                });
            });
        });
    });
};

/*
 * TODO comments
 * */
objToExport[API_ROOT + "updateSite/"] = function (req, res) {

    // auth
    Session.getSession(req, res, function (err, data) {

        // handle error
        if (err) { return Util.sendResponse(req, res, err, 400); }

        // handle undefined data
        if (!data) { return Util.sendResponse(req, res, "Please login.", 400); }

        // get form data
        getFormData(req, res, function (err, body) {

            // handle error
            if (err || !body) { return Util.sendResponse(req, res, err || body); }

            // validate data
            Validators.validateSite(data, body, {method: "update"}, function (err, siteToUpdate, options) {

                // handle error
                if (err) { return Util.sendResponse(req, res, err, 400); }

                // and insert the new site
                db.update({ q: options.query, d: siteToUpdate, db: "sites" }, function (err, data) {

                    // handle error
                    if (err) { return Util.sendResponse(req, res, err, 400); }

                    // send response
                    Util.sendResponse(req, res, err ? err : {output: "Successfully updated.", data: data}, err ? 400 : 200);
                });
            });
        });
    });
};

/*
 * Selects from database the site document and delete it
 *
 * Authored post request to /api/deleteSite with the following form data:
 *  - id: stringified mongo id
 * */
objToExport[API_ROOT + "deleteSite/"] = function (req, res) {

    // get form data
    getFormData(req, res, function (err, formBody) {

        // handle error
        if (err) { return Util.sendResponse(req, res, err, 400); }
        if (!formBody.id) { return Util.sendResponse(req, res, "Provide the site id.", 400); }

        // get session
        Session.getSession(req, res, function (err, data) {

            // handle errors
            if (err) { return Util.sendResponse(req, res, err, 400); }
            if (!data) { return Util.sendResponse(req, res, "Please login.", 400); }

            // build the query
            var query = {
                owner: data.email,
                _id:   Mongo.ObjectID(formBody.id)
            };

            // and make the database request
            db.remove({ q: query, db: "sites" }, function (err, data) {

                // handle error
                if (err) { return Util.sendResponse(req, res, err, 400); }

                // and send response
                Util.sendResponse(req, res, err ? err : {output: "Site deleted.", data: data});
            });
        });
    });
};

///////////////////////////////////
// Send messages
///////////////////////////////////
/*
 * TODO
 * */
objToExport[API_ROOT + "sendMessage/"] = function (req, res) {

    // get form data
    getFormData(req, res, function (err, formBody) {

        // handle error
        if (err) { return Util.sendResponse(req, res, err, 400); }

        var siteId;

        try {
            siteId = Mongo.ObjectID(formBody.id);
        } catch (e) {
            return Util.sendResponse(req, res, e.message, 400);
        }

        db.find({ q: { _id: siteId }, db: "sites" }, function (err, data) {
            // handle error
            if (err) { return Util.sendResponse(req, res, err, 400); }
            var site = data[0];
            if (!site) { return Util.sendResponse(req, res, "Cannot find the site.", 400); }
            Email.send({
                mandrill: {
                    apiKey: site.emailSettings.mandrill.apiKey
                },
                text: JSON.stringify(formBody, null, 4),
                to: site.emailSettings.to,
                subject: formBody.subject || "New message from Contact me"
            }, function (err) { 
                // handle error
                if (err) { return Util.sendResponse(req, res, err, 400); }
                // send response
                Util.sendResponse(req, res, "Message successfully sent.", 200);
            });
        });
    });
};

module.exports = objToExport;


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
