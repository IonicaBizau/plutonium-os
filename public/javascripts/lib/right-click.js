(function (window) {

    window.kindly_os = window.kindly_os || {};
    $.contextMenu({
        selector: 'body',
        callback: function(key, options) {
            debugger;
            window.kindly_os.model(key);
        },
        items: {
            "desktopSettings": {
                name: "Desktop settings"
            },
            "sep1": "---------",
            "quit": {
                name: "Logout"
            }
        }
    });

})(window);
