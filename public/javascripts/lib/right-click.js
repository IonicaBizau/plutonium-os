(function (window) {

    window.kindly_os = window.kindly_os || {};
    $.contextMenu({
        selector: '.desktop',
        callback: function(key, options) {
            if (key[0] === "%") {
                // TODO hardcode
                options.options =  {
                    port: 5000,
                    width: 600,
                    height: 400
                }
                window.kindly_os.commands.appStart(options.options);
                return;
            }
            window.kindly_os.model(key);
        },
        items: {
            "desktopSettings": {
                name: "Desktop settings"
            },
            "terminal": {
                name: "Terminal"
            },
            "%sample-app": {
                name: "Sample Application"
            },
            "sep1": "---------",
            "quit": {
                name: "Logout"
            }
        }
    });

})(window);
