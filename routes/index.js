var Api = require("./api");

/*
 *  Desktop
 * */
exports.index = function(req, res) {
    res.render("index");
};

exports.api = function (req, res) {
    if (req.method === "POST") {

        var options = req.body;

        if (!options.command) {
            res.writeHead(400, {'Content-Type': 'text/plain'});
            return res.end("Post a command.");
        }

        if (options.directory) {
            options.directory = APP_ROOT + "/public" + options.directory;
        }

        Api.execute(options, function (result) {
            res.writeHead(result.error && result.error !== "null" ? 400 : 200, {'Content-Type': 'text/plain'});
            result = JSON.stringify(result, null, 4);
            res.end(result);
        });

        return;
    }

    res.writeHead(400, {'Content-Type': 'text/plain'});
    return res.end("Post something here.");
};
