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
        // TODO WIndow state
        var $resMin = $("<i class='icon-resize-small'></i>").hide();
        var $resMax = $("<i class='icon-resize-full'></i>");
        var $minimize = $("<i class='icon-download-alt'></i>");

        $buttons.append([$close, $resMin, $resMax, $minimize]).children().addClass("window-bar-button");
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
            // close window
            close: function () {
                $newWindow.hide({ effect: "drop", direction: "up" }, function () {
                    $newWindow.remove();
                });
                return objToReturn;
            },
            // resize max
            resMax: function () {
                options.windowPosition = {};

                options.windowPosition.width = $newWindow.width();
                options.windowPosition.height = $newWindow.height();
                options.windowPosition.top = $newWindow.css("top");
                options.windowPosition.left = $newWindow.css("left");
                options.windowPosition.margin = $newWindow.css("margin");

                $newWindow.animate({
                    width: "100%",
                    height: "100%",
                    "top": "18px",
                    left: "0px",
                    margin: 0
                });

                $resMin.show();
                $resMax.hide();
                return objToReturn;
            },
            // resize min
            resMin: function () {
                $newWindow.animate(options.windowPosition || {});
                $resMin.hide();
                $resMax.show();
                return objToReturn;
            },
            // acitvate window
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

        // close
        $close.on("click", objToReturn.close);

        // resize
        $resMax.on("click", objToReturn.resMax);
        $resMin.on("click", objToReturn.resMin);

        // minimize
        $minimize.on("click", objToReturn.minimize);

        // acitvate window on mousedown
        $newWindow.on("mousedown", objToReturn.activate);

        var obj = {};
        $.extend(obj, $newWindow, objToReturn);
        return obj;
    };
})(window);
