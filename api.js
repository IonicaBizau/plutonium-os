var db = require("./lib/db.js");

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
     *      mandrillSettings: {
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
    var site = req.body;
    // TODO transform
    var siteToInsert = site;
    // TODO Validation
    db.setCollection("sites");
    db.insert({ d: siteToInsert }, function (err, data) {
        sendResponse(req, res, err ? err : data);
    });
};

module.exports = objToExport;

function sendResponse (req, res, content) {
    // TODO JSON headers
    res.end(JSON.stringify(content, null, 4));
}
