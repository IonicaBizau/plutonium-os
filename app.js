
/**
 * Module dependencies.
 */

var express = require('express');
var routes = require('./routes');
var user = require('./routes/user');
var http = require('http');
var path = require('path');
var store  = new express.session.MemoryStore;

var app = express();

// all environments
app.use(express.cookieParser());
app.use(express.session({ secret: 'something', store: store }));

app.set('port', process.env.PORT || 3000);
app.set('views', __dirname + '/views');
app.set('view engine', 'jade');
app.use(express.favicon());
app.use(express.logger('dev'));
app.use(express.bodyParser());
app.use(express.methodOverride());
app.use(app.router);
app.use(require('stylus').middleware(__dirname + '/public'));
app.use(express.static(path.join(__dirname, 'public')));

// development only
if ('development' == app.get('env')) {
  app.use(express.errorHandler());
}

CONFIG = require("./config");

// app routes
app.get('/', routes.index);
app.all('/login', user.login);
app.get('/logout', user.logout);
app.all('/signup', user.signup);

// logged user
app.get('/user', routes.user);

http.createServer(app).listen(app.get('port'), function () {
  console.log('Express server listening on port ' + app.get('port'));
});
