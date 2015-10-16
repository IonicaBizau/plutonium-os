var Electronify = require("electronify")
  , Messager = require("messager")
  , Abs = require("abs")
  , Fs = require("fs")
  , IsThere = require("is-there")
  ;

const LAUNCHER_PATH = Abs("~/.plutonium/shell/launcher.sock");
if (IsThere(LAUNCHER_PATH)) {
    Fs.unlinkSync(LAUNCHER_PATH);
}

var server = Messager.Server(LAUNCHER_PATH);
server.on("ready", function () {
    console.log("Launcher ready.");
    server.on("activateWindow", function () {
        setTimeout(function () {
            mainWindow.focus();
        }, 0);
    });
});

var app = Electronify(__dirname + "/../index.html", {
        width: 200
      , height: 800
      , resizable: false
      , y: 10
      , x: 35
      , frame: false
      , "skip-taskbar": true
      , type: "desktop"
   //   , "always-on-top": true
      , transparent: true
});
