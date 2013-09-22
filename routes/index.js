var Api = require("./api");

/*
 *  Desktop
 * */
exports.index = function(req, res) {
    res.render("index");
};

exports.api = function (req, res) {
    if (req.method === "POST") {

        var command = req.body.command;

        if (!command) {
            res.writeHead(400, {'Content-Type': 'text/plain'});
            return res.end("Post a command.");
        }

        Api.execute(command, function (result) {
            res.writeHead(result.error && result.error !== "null" ? 400 : 200, {'Content-Type': 'text/plain'});
            result = JSON.stringify(result, null, 4);
            console.log(result);
            res.end(result);
        });

        return;
    }

    res.writeHead(400, {'Content-Type': 'text/plain'});
    return res.end("Post something here.");
};
