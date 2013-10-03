// require config, and set its value into a magic global variable
CONFIG = require("./config");

// require node-static
var static = require('node-static'),
  http = require('http'),
  util = require('util');

// set webroot
var webroot = './public',
  port = 8080;

// set file variable
var file = new(static.Server)(webroot);
var routes = require("./routes.json");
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

    // get the route object from routes
    var route = routes[url];

    // if it exists
    if (route && route.url) {

        // serve the file
        var promise = file.serveFile(route.url, "", {}, req, res);

        // if an error appears
        promise.on("error", function (err) {
            // not found error
            if (err.code === "ENOENT") {
                res.end("404 - Not found.");
            }
        });
        return;
    }

    // maybe the route is an api url
    var api = apis[url];
    console.log(apis, api, url);
    if (typeof api === "function") {
        api(req, res);
        return;
    }

    // serve file
    file.serve(req, res, function(err, result) {
        // check for error
        if (err) {
            console.error('Error serving %s - %s', req.url, err.message);
            // 404 or 500
            if (err.status === 404 || err.status === 500) {
                // 404.html or 500.html
                var promise = file.serveFile(util.format('/%d.html', err.status), err.status, {}, req, res);
                promise.on("error", function () {
                    res.end("Error: " + err.status.toString());
                });
            } else {
                res.writeHead(err.status, err.headers);
                res.end();
            }
        } else {
            console.log('%s - %s', req.url, res.message);
        }
    });
}).listen(port);

// print some output
console.log('node-static running at http://localhost:%d', port);
