var spawn = require('child_process').spawn;
var exec = require('child_process').exec;
var walk    = require('walk');

module.exports = {
    execute: runCommand
};

function runCommand (options, callback) {

    var command = options.command;
    var result = {
        error: "",
        output: "",
        stderr: ""
    };

    callback = callback || function () {};

    if (typeof options === "string") { command = options; }

    switch (command) {
        case "getFilesFromDirectory":
            if (!options.directory) {
                result.error = "directory key is missing";
                return callback(result);
            }
            var files   = [];
            console.log(options.directory);
            var walker  = walk.walk(options.directory, { followLinks: false });
            walker.on('file', function(root, stat, next) {
                files.push(root + "/" + stat.name);
                console.log(stat.name);
                next();
            });

            walker.on('end', function() {
                result.output = files;
                for (var i in files) {
                    files[i] = files[i].replace(APP_ROOT + "/public", "");
                }
                callback(result);
            });
            return;

        default:
            var child = exec(command, function (error, stdout, stderr) {
                result.error += error;
                result.output += stdout;
                result.stderr += stderr;
            }).on("close", function (code) {
                callback(result);
            });
            return;
    }
}
