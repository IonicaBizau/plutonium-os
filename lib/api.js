var events = require('events');
var eventEmitter = new events.EventEmitter();

var YahooMessenger = require('yahoomessenger');
var Util = require("./util");
var loggedIn = false;

YahooMessenger.newInstance();

var YContacts;

exports["/api/login/"] = function (req, res) {

    Util.getFormData(req, res, function (err, formData) {
        YahooMessenger.login(formData.id, formData.password);
        YahooMessenger.on('loginSuccessful', function (data) {
            loggedIn = true;
            res.writeHead(302, {
                'Location': '/html/logged_in/contacts.html'
            });
            res.end();
        });
    });
};

exports["/api/getContacts/"] = function (req, res) {
    if (!loggedIn) {
        return Util.sendResponse(req, res, "You are not logged in.", 403);
    }

    if (!YContacts) {
        eventEmitter.on("contactsSet", function () {
            Util.sendResponse(req, res, YContacts, 200);
        });
    } else {
        Util.sendResponse(req, res, YContacts, 200);
    }
};

  
YahooMessenger.on("friendsList", function (contacts) {
    YContacts = contacts;
    eventEmitter.emit("contactsSet");
});
