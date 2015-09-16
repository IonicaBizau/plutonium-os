/*
 *  This file create the BAT object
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

    if (typeof BAT !== "undefined") { return; }
    window.BAT = {};
    for (var i = 0; i < functions.length; ++i) {
       BAT[functions[i]] = foo;
    }
})(window);
