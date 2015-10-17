var Electronify = require("electronify")
  , Messager = require("messager")
  , Abs = require("abs")
  , Fs = require("fs")
  , IsThere = require("is-there")
  ;

const LAUNCHER_PATH = Abs("~/.plutonium/shell/launcher.sock")
    , SERVER_PATH = Abs("~/.plutonium/shell/main.sock")
    ;

if (IsThere(LAUNCHER_PATH)) {
    Fs.unlinkSync(LAUNCHER_PATH);
}

var server = Messager.Server(LAUNCHER_PATH);
server.on("ready", function () {
    var main = Messager.Client(SERVER_PATH);
    server.on("activateWindow", function () {
        setTimeout(function () {
            app.mainWindow.focus();
        }, 0);
    });
    main.send("launcherReady");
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
