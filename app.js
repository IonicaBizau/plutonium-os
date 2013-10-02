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

// create server
http.createServer(function(req, res) {
    // on end
    req.addListener('end', function() {
        // serve file
        file.serve(req, res, function(err, result) {
            // check for error
            if (err) {
                console.error('Error serving %s - %s', req.url, err.message);
                // 404 or 500
                if (err.status === 404 || err.status === 500) {
                    // 404.html or 500.html
                    file.serveFile(util.format('/%d.html', err.status), err.status, {}, req, res);
                } else {
                    res.writeHead(err.status, err.headers);
                    res.end();
                }
            } else {
                console.log('%s - %s', req.url, res.message);
            }
        });
    });
}).listen(port);

// print some output
console.log('node-static running at http://localhost:%d', port);
