var App = require('app')
  , BrowserWindow = require('browser-window')
  , Resolution = require("screenres")
  , Messager = require("messager")
  ;

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is GCed.
var mainWindow = null;
var SERVER_PATH = Abs("~/.plutonium/shell/wallpaper.sock")

// Quit when all windows are closed.
App.on('window-all-closed', function() {
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform != 'darwin') {
    app.quit();
  }
});

var res = Resolution.get();

App.on('ready', function() {
    mainWindow = new BrowserWindow({
        width: res[0]
      , height: res[1]
      , resizable: false
      , frame: false
      //, fullscreen: true
      , type: "desktop"
    });
    mainWindow.loadUrl('file://' + __dirname + '/../index.html');
    //mainWindow.openDevTools();
    mainWindow.on('closed', function() {
        mainWindow = null;
    });
    console.log(">", mainWindow.id);
    console.log(mainWindow);
});
