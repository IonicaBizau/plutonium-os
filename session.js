// require cookies
var Cookies = require ("cookies"),
    db = require("./lib/db.js"),
    keys = require( "keygrip" )();

var objToExport = {};

// start a new session
objToExport.start = function (req, res, data, callback) {

    // force data to be an empty object
    data = data || {};

    // force callback to be a function
    callback = callback || function () {};

    // and set sid cookie
    cookies = new Cookies(req, res, keys);

    // get sid
    var sid = cookies.get("sid");

    // verify the sid
    if (sid) { return callback("Session id exists aready."); }

    sid = getHash();
    cookies.set("sid", sid, { signed:false, httpOnly: false });

    // save sid into data
    data._sid = sid;

    // insert data in database
    db.insert({d: data, db: "sessions"}, callback);
};

// end session
objToExport.end = function (req, res, callback) {
    // force callback to be a function
    callback = callback || function () {};
    cookies = new Cookies(req, res, keys);

    // get sid
    var sid = cookies.get("sid");

    // verify the sid
    if (!sid) { return callback("Session id is missing."); }

    // remove sid from cookies
    cookies.set("sid", undefined);

    // remove data from database
    db.remove({q: {_sid: sid}, db: "sessions"}, callback);
};

// get session
objToExport.getSession = function (req, res, callback) {
    // force callback to be a function
    callback = callback || function () {};
    cookies = new Cookies(req, res, keys);

    // get sid
    var sid = cookies.get("sid");

    // verify the sid
    if (!sid) { return callback("Session id is missing."); }

    // remove data from database
    db.find({q: {_sid: sid}, db: "sessions"}, function (err, data) {
        if (err) { return callback(err); }
        callback(null, data[0]);
    });
}

function getHash () {
    return Math.random().toString(36).substring(2).toUpperCase();
}

module.exports = objToExport;
