module.exports = {
    start: function (options, callback) {

        options = options || {};
        callback = callback || function () {};

        var newApp = require(APP_ROOT + "/apps/" + options.appName + "/server.js");

        if (typeof newApp.start === "function") {
            newApp.start(options.options, callback);
        }

        callback();
    }
};
