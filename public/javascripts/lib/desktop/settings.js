(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.desktopSettings = function () {
        var $newWindow = new kindly_os.KindlyWindow({
            title: "Desktop Settings",
            body: "Test lorem ipsum",
        });

        $newWindow.show().activate();
    };

})(window);
