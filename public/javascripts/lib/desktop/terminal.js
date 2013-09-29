(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.terminal = function () {
        var $iframe = $("<iframe>");
        $iframe.attr("src", "http://localhost:8080");

        var $newWindow = new kindly_os.KindlyWindow({
            title: "Terminal",
            body: $iframe,
            hPosition: "center",
            vPosition: "center",
            minWidth: "600px",
            minHeight: "400px"
        }).addClass("kindly-terminal");

        $newWindow.show().activate();
        $newWindow
            .find($iframe).hide()
            .parent().append("<img src='/images/spinner.gif' class='spinner'>");

        $iframe.on("load", function () {
            $newWindow.find(".spinner").hide();
            $iframe.show();
        });
    };

})(window);
