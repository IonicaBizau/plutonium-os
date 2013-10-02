var fs = require('fs');

var startupApps = [ "sample-app" ];
var appStarter = require("./app-starter");

var runningApps = {};
var complete = 0;

for (var i = 0; i < startupApps.length; ++i) {
    (function (app) {
        appStarter.start({
            appName: app,
            options: {
                port: Math.floor(Math.random() * 10000)
            }
        }, function (err, data) {

            if (++complete === startupApps.length) {
                runningApps[app] = data;

                fs.writeFile(APP_ROOT + "/public/apps.json", JSON.stringify(runningApps, null, 4), function(err) {
                    if (err) { console.log(err); }
                    console.log("Wrote apps.json file.");
                });
            }

            if (err) { return console.log("Error starting: ", app, err); }
            console.log("Started ", app, data);
        });
    })(startupApps[i]);
}
