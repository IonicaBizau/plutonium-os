// require cookies
var Cookies = require ("cookies"),
    keys = require( "keygrip" )();

var objToExport = {};

// start a new session
objToExport.start = function (req, res, callback) {
    // force callback to be a function
    callback = callback || function () {};

    // and set sid cookie
    cookies = new Cookies(req, res, keys);

    var sid = getHash();
    cookies.set("sid", sid, { signed:false, httpOnly: false });
    // TODO Mongo insert
};

objToExport.end = function (req, res, callback) {
    // force callback to be a function
    callback = callback || function () {};

    // set undefined for sid
    cookies = new Cookies(req, res, keys);
    cookies.set("sid", undefined, { signed:false, httpOnly: false });

    // TODO mongo remove
    callback();
};

objToExport.getSession = function (req, res, callback) {
    // TODO
    callback = callback || function () {};
    data = {};
    callback(null, data);
    // TODO Mongo find
}

function getHash () {
    return Math.random().toString(36).substring(2).toUpperCase();
}

module.exports = objToExport;
