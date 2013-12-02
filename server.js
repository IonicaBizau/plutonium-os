// require config, and set its value into a magic global variable
var Url = require('url');

// require node-static
var JohnnysStatic = require('johnnys-node-static'),
  http = require('http'),
  util = require('util');

// set webroot
var port = 8080;

// set file variable
JohnnysStatic.setStaticServer({root: __dirname + "/public"});
JohnnysStatic.setRoutes({
    "/": {
        "url": "/html/index.html"
    },
    "/contacts/": {
        "url": "/html/logged_in/contacts.html"
    },
    "/login/": {
        "url": "/html/login/login.html"
    }
});

// require apis
var apis = require(__dirname + "/lib/api");

// create server
var server = http.createServer(function(req, res) {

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

    // maybe the route is an api url
    var api = apis[pathName];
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
console.log("Johnny's Statique running at http://localhost:%d", port);

// Socket.io server listens to our app
var io = require('socket.io').listen(server);

io.sockets.on('connection', function(socket) {
    setTimeout(function () {
        socket.emit("conversation.start", {friendId: "bizauionica"});
    }, 5000);
});
