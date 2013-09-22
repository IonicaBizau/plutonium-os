var spawn = require('child_process').spawn;
var exec = require('child_process').exec;

module.exports = {
    execute: runCommand
};

function runCommand (command, callback) {

    var result = {
        error: "",
        output: "",
        stderr: ""
    };

    var child = exec(command, function (error, stdout, stderr) {
        result.error += error;
        result.output += stdout;
        result.stderr += stderr;
    }).on("close", function (code) {
        callback ? callback(result) : "";
    });
}
