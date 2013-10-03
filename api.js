var db = require("./lib/db.js");
var qs = require('querystring');

var API_ROOT = "/api/"
var objToExport = {};

/*
 * Selects from database the site documents that match to the
 * query sent in req.body
 * */
objToExport[API_ROOT + "getSites/"] = function (req, res) {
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

    db.setCollection("sites");
    db.find({ q: {} }, function (err, data) {
        sendResponse(req, res, err ? err : data);
    });
};

/*
 *  Inserts a new site document in the database
 * */
objToExport[API_ROOT + "insertSite/"] = function (req, res) {
    getFormData(req, res, function (err, body) {
        // TODO Handle error
        if (err || !body) { return; }

        // TODO transform
        var siteToInsert = body;
        console.log(body);
        // TODO Validation
        db.setCollection("sites");
        db.insert({ d: siteToInsert }, function (err, data) {
            sendResponse(req, res, err ? err : data);
        });
    });
};

module.exports = objToExport;

function sendResponse (req, res, content) {
    // TODO JSON headers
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
