var App = require('app')
  , BrowserWindow = require('browser-window')
  ;

console.log(11);

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is GCed.
var mainWindow = null;

// Quit when all windows are closed.
App.on('window-all-closed', function() {
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform != 'darwin') {
    app.quit();
  }
});

App.on('ready', function() {
    mainWindow = new BrowserWindow({
        width: 200
      , height: 800
      , resizable: false
      , y: 10
      , x: 35
      , frame: false
      , "skip-taskbar": true
   //   , type: "desktop"
      , "always-on-top": true
      , transparent: true
    });
    console.log(mainWindow.isAlwaysOnTop())
    mainWindow.setAlwaysOnTop(true);
    console.log(mainWindow.isAlwaysOnTop())
    mainWindow.loadUrl('file://' + __dirname + '/../index.html');
    //mainWindow.openDevTools();
    mainWindow.on('closed', function() {
        mainWindow = null;
    });
    mainWindow.on("focus", function () {
        console.log(">");
    });
});
