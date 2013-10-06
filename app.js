// require config, and set its value into a magic global variable
CONFIG = require("./config");

// require node-static
var JohnnysStatic = require('johnnys-node-static'),
  http = require('http'),
  util = require('util');

// set webroot
var port = 8080;

// set file variable
JohnnysStatic.setStaticServer({root: "./public"});
JohnnysStatic.setRoutes(require("./routes.json"))

var apis = require("./api");

// create server
http.createServer(function(req, res) {

    // get the url
    var url = req.url;
    // verify if it doesn't end with '/'
    if (url.slice(-1) !== "/") {
        // if yes, add '/'
        url += "/";
    }

    // if it exists
    if (JohnnysStatic.exists(req, res)) {

        // serve the file
        JohnnysStatic.serve(req, res, function (err) {

            // not found error
            if (err.code === "ENOENT") {
                res.end("404 - Not found.");
            }

            // other error
            res.end(err.toString());
        });

        return;
    }

    // maybe the route is an api url
    var api = apis[url];
    if (typeof api === "function") {
        api(req, res);
        return;
    }

    // serve file
    JohnnysStatic.serveAll(req, res, function(err, result) {
        // check for error
        if (err) {
            res.writeHead(err.status, err.headers);
            res.end();
        } else {
            console.log('%s - %s', req.url, result.message);
        }
    });
}).listen(port);

// print some output
console.log('node-static running at http://localhost:%d', port);
