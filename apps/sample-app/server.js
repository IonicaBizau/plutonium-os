var http = require("http");
var static = require('node-static');

// Node static: public_html folder
var file = new(static.Server)('./public');

var running = false;

exports.start = function (options, callback) {

    options = options || {};
    callback = callback || function () {};

    // Create server
    var srv = http.createServer(function(req, res){
        res.end("Hello World!");
    });

    var PORT = options.port || process.argv[2] || 8000;
    srv.listen(PORT);

    callback(null, {
        port: PORT
    });
}
