var x11 = require('x11');

var PointerMotion = x11.eventMask.PointerMotion;
x11.createClient(function(err, display) {
    var X = display.client;
    var root = display.screen[0].root;

    // mode: 0 replace, 1 prepend, 2 append
    // mode, wid, name, type, format, data
    X.InternAtom(true, "_NET_WM_WINDOW_TYPE", function (err, atomId) {
        X.InternAtom(true, "_NET_WM_WINDOW_TYPE_DESKTOP", function (err, desktop) {
debugger
            X.ChangeProperty(0, Number(process.argv[2]), atomId, X.atoms.ATOM, 8, desktop);
        });
    });
});
