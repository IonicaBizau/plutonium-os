/*
 *  This file create the $API object 
 *  to prevent errors in browser when not openning the 
 *  web page in the Johnny's Webview.
 *
 * */

(function (window) {
    var foo = function () {
        console.log("Warning: This page must be loaded in Johnny's Web view");
    };

    var functions = [
        "setWindowFlags",
        "setWindowState"
    ];

    if (typeof $API !== "undefined") { return; }
    window.$API = {};
    for (var i = 0; i < functions.length; ++i) {
       $API[functions[i]] = foo; 
    }
})(window);
