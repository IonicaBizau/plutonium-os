var im = require("imagemagick");
var directory = require("./directory");
var spawn = require("child_process").spawn;

var imagesDir = __dirname + "/images";
var resizedDir = __dirname + "/resized";

console.log("Copying files to resize dir.");
console.log(imagesDir + " ---> " + resizedDir);

var copy = false;


var cp;
if (copy) {

    cp = spawn("cp", ["-r", imagesDir, resizedDir]);

    cp.stdout.on("data", function (data) {
        console.log("stdout: " + data);
    });

    cp.stderr.on("data", function (data) {
        console.log("stderr: " + data);
    });

    cp.on("close", function (code) {
        resize();
    });
}
else { resize() }

function resize () {
    console.log("> Finished copying.");

    console.log("> Reading files.");

    directory.read(resizedDir, function (err, files) {
        if (err) throw err;

        console.log("> Found " + files.length + " files.");

        var resized = 0;
        console.log("Resizing...");
        var i = 0;
        resizeRecursive (files[i]);

        var fails = [];
        function resizeRecursive (file) {
            im.resize({
                srcPath: file,
                dstPath: file,
                height:   200
            }, function(err, stdout, stderr){
                if (err) { console.log(">>>> " + i + " STOP! :: " + JSON.stringify(err)); fails.push(file); }
                if (changeProgress(i, files.length)) {
                   console.log("Fails! ", JSON.stringify(fails, null, 4));
                }
                resizeRecursive(files[++i]);
            });
        }
    });
}

function changeProgress (x, y) {
    // x .......... y
    // p ......... 100

    var p = x * 100 / y;
    console.log(Math.floor(p) + "%" + "| " + x + " of " + y);
    if ( x == y - 1 || x == y) {
        return true;
    }
    else { return false; } }
