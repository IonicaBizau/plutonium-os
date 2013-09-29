(function (window) {

    window.kindly_os = window.kindly_os || {};
    $.contextMenu({
        selector: '.desktop',
        callback: function(key, options) {
            window.kindly_os.model(key);
        },
        items: {
            "desktopSettings": {
                name: "Desktop settings"
            },
            "terminal": {
                name: "Terminal"
            },
            "sep1": "---------",
            "quit": {
                name: "Logout"
            }
        }
    });

})(window);
