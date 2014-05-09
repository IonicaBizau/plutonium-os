// require config, and set its value into a magic global variable
var Url = require('url');

// require node-static
var Statique = require('statique'),
  http = require('http'),
  util = require('util');

// set webroot
var port = 8080;

// set file variable
Statique.server({root: __dirname + "/public"});
Statique.setRoutes({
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
    if (pathName.slice(-1) !== "/") {
        pathName += "/";
    }

    // maybe the route is an api url
    var api = apis[pathName];
    if (typeof api === "function") {
        api(req, res);
        return;
    }

    Statique.serve(req, res);

}).listen(port);

// print some output
console.log("Statique running at http://localhost:%d", port);

// Socket.io server listens to our app
var io = require('socket.io').listen(server);

io.sockets.on('connection', function(socket) {
    setTimeout(function () {
        socket.emit("conversation.start", {friendId: "bizauionica"});
    }, 5000);
});
