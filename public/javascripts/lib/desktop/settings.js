(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.desktopSettings = function () {
        var $newWindow = new kindly_os.KindlyWindow({
            title: "Desktop Settings",
            body: "Test lorem ipsum",
            minWidth: 840,
            maxWidth: 840,
            minHeight: 530,
            hPosition: "center",
            vPosition: "center"
        });

        $newWindow.show().activate();
        var $body = $("<div>").addClass("backgrounds");

        $(document).on("click", ".background img", function () {
            var url = $(this).attr("src");
            var $newWallpaper = $("<img>").addClass("wallpaper");
            var $desktop = $(".desktop");
            $desktop.stop(true).animate({ opacity: 0 }, function () {
            $newWallpaper.attr("src", url.substring(7));
                $newWallpaper.on("load", function () {
                    $desktop.stop(true).animate({opacity: 1});
                });
                $desktop.empty();
                $desktop.append($newWallpaper);
            });
        });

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

                $newWindow.setBody($body);
            }
        });
    };

})(window);
