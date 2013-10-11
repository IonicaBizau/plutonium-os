var Validators = {};
var Util = require("./util");
var Mongo = require("mongodb");

// Validate site
Validators.validateSite = function (data, body, options, callback) {

    // body, callback
    if (typeof options === "function") {
        // set callback
        callback = options;
        // set default options
        options = {method: "insert"}
    }

    // build site object
    var siteObject = {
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
        updated: new Date().toString()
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

    if (options.method === "update") {
        required.push("_id");
        siteObject._id = body["_id"];
    }

    // verify the required fields
    for (var i = 0; i < required.length; ++i) {
        if (Util.isRequired(Util.findValue(siteObject, required[i]))) {
            return callback(required[i] + " is required.", 400);
        }
    }

    // parse JSON object/arrays
    // emailSettings.to
    try {
        siteObject.emailSettings.to = JSON.parse(siteObject.emailSettings.to);
    } catch (e) { return callback("Error parsing emailSettings.to: " + e.message, 400); }
    // security.origins
    try {
        siteObject.security.origins= JSON.parse(siteObject.security.origins);
    } catch (e) { return callback("Error parsing security.origins: " + e.message, 400); }

    var callbackOptions;
    if (options.method === "update") {

        query = {
            _id: new Mongo.ObjectID(body["_id"]),
            owner: data.email
        };

        callbackOptions = callbackOptions || {};
        callbackOptions.query = query;
        delete siteObject._id;
    }

    return callback(undefined, siteObject, callbackOptions);
};

module.exports = Validators;
