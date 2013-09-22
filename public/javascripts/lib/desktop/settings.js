(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.desktopSettings = function () {
        var $newWindow = new kindly_os.KindlyWindow({
            title: "Desktop Settings",
            body: "Test lorem ipsum",
        });

        $newWindow.show().activate();
        var $body = $("<div>").addClass("backgrounds");
        $.ajax({
            type:"post",
            url: "/api",
            data: {command: "getFilesFromDirectory", directory: "/images/backgrounds"},
            success: function (data) {
                var backgrounds = JSON.parse(data).output;
                for (var i = 0; i < backgrounds.length; ++i) {
                    var $background = $("<div>").addClass("background");
                    var $img = $("<img>");
                    $img.attr("src", "/small/" + backgrounds[i]);
                    $background.append($img);
                    $body.append($background);
                }

                $(".background img").on("click", function () {
                    $("body").css("background", "url('" + $(this).attr("src").substrnig(6) + "')");
                });
                $newWindow.setBody($body);
            }
        });
    };

})(window);
