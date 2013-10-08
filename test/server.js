// require node-static
var JohnnysStatic = require('johnnys-node-static'),
  http = require('http')
  Url  = require("url"),
  util = require('util');

// set webroot
var port = 9000;

// set file variable
JohnnysStatic.setStaticServer({root: "./public"});
JohnnysStatic.setRoutes({
    "/": {
        "url": "/index.html"
    }
})

// create server
http.createServer(function(req, res) {

    // get the url
    var pathName = Url.parse(req.url, true).pathname;
    // verify if it doesn't end with '/'
    if (pathName.slice(-1) !== "/") {
        // if yes, add '/'
        pathName += "/";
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
