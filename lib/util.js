var Util = {};
var qs = require("querystring");

/*
 *  Send response to the client
 * */
Util.sendResponse = function (req, res, content, status, contentType, force) {

    // if not provided, status is 200
    status = status || 200;

    // set the content type
    contentType = contentType || "application/json";

    // set headers and status code
    res.writeHead(status, {"Content-Type": contentType});

    // handle mongo errors
    if (content instanceof Error) {
        content = content.message;
    }

    // TODO Comments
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
};

/*
 *  Finds value in object using dot notation
 *
 * */
Util.findValue = function (parent, dotNot) {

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

/*
 *  Returns true if the validation is NOT passed
 *  and false if the validation IS passed
 * */
Util.isRequired = function (value) {
    if (["", undefined].indexOf(value) > -1) {
        return true;
    }
    return false;
}

/*
 *  Returns the form data
 *
 * */
Util.getFormData = function (request, response, callback) {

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

module.exports = Util;
