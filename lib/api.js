var YahooMessenger = require('yahoomessenger');
var Util = require("./util");

YahooMessenger.newInstance();

var YContacts = {};

exports["/api/login/"] = function (req, res) {

    Util.getFormData(req, res, function (err, formData) {
        YahooMessenger.login(formData.id, formData.password);
        YahooMessenger.on('loginSuccessful', function (data) {
            res.writeHead(302, {
                'Location': '/html/logged_in/contacts.html'
            });
            res.end();
        });
    });
};

exports["/api/getContacts/"] = function (req, res) {
    Util.sendResponse(req, res, YContacts, 200);
};

  
YahooMessenger.on("friendsList", function (contacts) {
    YContacts = contacts;
});
