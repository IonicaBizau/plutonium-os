var Spawn = require("child_process").spawn;

Spawn("npm", ["start"], { cwd: __dirname + "/wallpaper" });
setTimeout(function() {
Spawn("npm", ["start"], { cwd: __dirname + "/launcher" });

}, 100);
