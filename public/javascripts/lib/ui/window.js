(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.config = window.kindly_os.config || {};
    window.kindly_os.config.kindly_window = {
        zIndexes: {
            active: 1002,
            inactive: 1001
        },
        classes: {
            win: "kindly-window",
            winBar: "window-bar",
            winButtons: "window-buttons",
            winTitle: "window-title",
            winBody: "window-body"
        }
    };

    window.kindly_os.KindlyWindow = function (options) {
        var $newWindow = $("<div>").addClass(window.kindly_os.config.kindly_window.classes.win);

        var $windowBar = $("<div>").addClass(window.kindly_os.config.kindly_window.classes.winBar);
        var $buttons = $("<div>").addClass(window.kindly_os.config.kindly_window.classes.winButtons);
        var $close = $("<i class='icon-remove'></i>");
        $buttons.append($close);
        // TODO Window buttons
        $windowBar.append($buttons);

        var $title = $("<div>").addClass(window.kindly_os.config.kindly_window.classes.winTitle);
        $title.html(options.title);
        $windowBar.append($title);

        var $windowBody = $("<div>").addClass(window.kindly_os.config.kindly_window.classes.winBody);
        $windowBody.html(options.body);

        $newWindow.append($windowBar);
        $newWindow.append($windowBody);

        $newWindow.draggable({
            handle: $title
        });

        $newWindow.resizable({
            maxHeight: options.maxHeight,
            maxWidth: options.maxWidth,
            minHeight: options.minHeight,
            minWidth: options.minWidth
        });

        if (options.minWidth) {
            $newWindow.width(options.minWidth);
        }

        if (options.minHeight) {
            $newWindow.height(options.minHeight);
        }

        var objToReturn = {
            setTitle: function (newTitle) {
                $title.html(newTitle);
                return objToReturn;
            },
            setBody: function (newBody) {
                $windowBody.html(newBody);
                return objToReturn;
            },
            show: function () {
                $newWindow.appendTo(".window-view");
                $newWindow.hide().show({ effect: "drop", direction: "up" });
                return objToReturn;
            },
            close: function () {
                $newWindow.hide({ effect: "drop", direction: "up" }, function () {
                    $newWindow.remove();
                });
                return objToReturn;
            },
            activate: function () {
                $("." + window.kindly_os.config.kindly_window.classes.win).css("z-index", window.kindly_os.config.kindly_window.zIndexes.inactive);
                $newWindow.css("z-index", window.kindly_os.config.kindly_window.zIndexes.active);
                return objToReturn;
            },
            setPosition: function (x, y) {
                var monitorSize = {
                    x: $(window).width(),
                    y: $(window).height()
                };

                if (x === "center") {
                    x = "50%";
                }

                if (y === "center") {
                    y = "50%";
                }

                var css = {
                    top: x || $newWindow.css("top"),
                    left: y || $newWindow.css("left"),
                    "margin-left": - $newWindow.width() / 2,
                    "margin-top": - $newWindow.height() / 2
                };

                console.log(css, monitorSize);
                $newWindow.css(css);
            }
        };

        if (options.hPosition || options.vPosition) {
            objToReturn.setPosition(options.hPosition, options.vPosition);
        }

        $close.on("click", objToReturn.close);
        $newWindow.on("mousedown", objToReturn.activate);

        return objToReturn;
    };
})(window);
