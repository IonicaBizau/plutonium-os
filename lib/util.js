var Util = {};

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

module.exports = Util;
