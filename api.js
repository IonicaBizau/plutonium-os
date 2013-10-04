var db = require("./lib/db.js");
var qs = require('querystring');

var API_ROOT = "/api/"
var objToExport = {};

/*
 * Selects from database the site documents that match to the
 * query sent in req.body
 * */
objToExport[API_ROOT + "getSites/"] = function (req, res) {

    // TODO Auth
    /*
     * {
     *    basic: {
     *      label: "string",
     *      description: "string"
     *    },
     *    emailSettings: {
     *      to: [
     *          {
     *              name: "string",
     *              email: "email"
     *          }
     *      ],
     *      mandrill: {
     *          apiKey: "...",
     *          clientId: "..."
     *      }
     *    },
     *    form: {
     *      fields: [
     *          {
     *              label: "string",
     *              type: "string",
     *              required: boolean,
     *              hash: timestamp
     *          }
     *      ],
     *      css: "string"
     *    },
     *    "security": {
     *      origins: [
     *          "string" (link)
     *      ]
     *    },
     *    ----------
     *    "statistics": {
     *      messages: {
     *          sent: number
     *      }
     *    }
     * }
     *
     * */

    // TODO Hardoded query
    db.find({ q: {}, db: "sites" }, function (err, data) {
        sendResponse(req, res, err ? err : data);
    });
};

/*
 *  Inserts a new site document in the database
 * */
objToExport[API_ROOT + "insertSite/"] = function (req, res) {

    // TODO Auth
    getFormData(req, res, function (err, body) {
        // TODO Handle error
        if (err || !body) { return; }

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
                // array of objects
                // {
                //     label: "string",
                //     type: "string",
                //     required: boolean,
                //     hash: timestamp
                // }
                fields:           body["form.fields"]
            },
            // object
            security: {
                // array of strings
                origins:          body["security.origins"]
            }
        };

        var required = [
            "basic.label",
            "emailSettings.to",
            "emailSettings.mandrill.apiKey",
            "emailSettings.mandrill.clientId",
            "form.fields",
            "security.origins"
        ];

        // verify the required fields
        for (var i = 0; i < required.length; ++i) {
            if (isRequired(findValue(siteToInsert, required[i]))) {
                return sendResponse(req, res, required[i] + " is required.");
            }
        }

        // parse JSON object/arrays
        // emailSettings.to
        try {
            siteToInsert.emailSettings.to = JSON.parse(siteToInsert.emailSettings.to);
        } catch (e) { return sendResponse(req, res, "Error parsing emailSettings.to: " + e.message); }
        // form.fields
        try {
            siteToInsert.form.fields = JSON.parse(siteToInsert.form.fields);
        } catch (e) { return sendResponse(req, res, "Error parsing form.fields: " + e.message); }
        // security.origins
        try {
            siteToInsert.security.origins= JSON.parse(siteToInsert.security.origins);
        } catch (e) { return sendResponse(req, res, "Error parsing security.origins: " + e.message); }

        // and insert the new site
        db.insert({ d: siteToInsert, db: "sites" }, function (err, data) {
            sendResponse(req, res, err ? err : data);
        });
    });
};

module.exports = objToExport;

function sendResponse (req, res, content) {
    // TODO JSON headers

    // handle mongo errors
    if (content instanceof Error) {
        content = content.message;
    }

    res.end(JSON.stringify(content, null, 4));
}

/*
 *  Returns the form data
 *
 * */
function getFormData(request, response, callback) {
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

    // if not post, callback undefined
    callback(undefined, undefined);
}

function isRequired (value) {
    if (["", undefined].indexOf(value) > -1) {
        return true;
    }
    return false;
}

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
