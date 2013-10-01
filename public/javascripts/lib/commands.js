(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.commands = {
        // start an application
        appStart: function (options) {
            // if port is provided
            if (options.port) {

                options.width = options.width || 400;
                options.height = options.height || 200;

                var winOptions = {};
                $.extend(winOptions, options);
                delete winOptions.port;

                var win = window.open("http://localhost:" + options.port, "", buildWindowOptions(winOptions));
                return;
            }
        }
    };

    function buildWindowOptions (obj) {
        var str = "";
        for (var key in obj) {
            str += key + "=" + obj[key] + ",";
        }

        return str.substring(0, str.length - 1);
    }

})(window);
