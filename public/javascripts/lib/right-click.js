(function (window) {

    window.kindly_os = window.kindly_os || {};
    $.contextMenu({
        selector: '.desktop',
        callback: function(key, options) {
            if (key[0] === "%") {

                $.getJSON("/apps.json", function (data) {
                    window.kindly_os.commands.appStart(data[key.substring(1)]);
                });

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
