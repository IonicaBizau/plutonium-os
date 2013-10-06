// require cookies
var Cookies = require ("cookies"),
    keys = require( "keygrip" )();

var objToExport = {};

objToExport.start = function (req, res, callback) {
    var cookies = new Cookies(req, res, keys);
    cookies
      // set a regular cookie
      .set( "unsigned", "foo", { signed:false, httpOnly: false } )

      // set a signed cookie
      .set( "signed", "bar", { signed: true } )

      // mimic a signed cookie, but with a bogus signature
      .set( "tampered", "baz" )
      .set( "tampered.sig", "bogus" )

      // set a cookie that will be overwritten
      .set( "overwrite", "old-value", { signed: true } )
      .set( "overwrite", "new-value", { overwrite: true, signed: true } );
};

module.exports = objToExport;
