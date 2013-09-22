(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.KindlyWindow = function (options) {
        var $newWindow = $("<div>").addClass("kindly-window");

        var $windowBar = $("<div>").addClass("window-bar");
        var $buttons = $("<div>").addClass("window-buttons");
        var $close = $("<i class='icon-remove'></i>");
        $buttons.append($close);
        // TODO Window buttons
        $windowBar.append($buttons);

        var $title = $("<div>").addClass("window-title");
        $title.html(options.title);
        $windowBar.append($title);

        var $windowBody = $("<div>").addClass("window-body");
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
                // TODO To body?
                $newWindow.appendTo("body");
                $newWindow.hide().fadeIn();
                return objToReturn;
            },
            close: function () {
                $newWindow.fadeOut(function () {
                    $newWindow.remove();
                });
            }
        };

        $close.on("click", objToReturn.close);

        return objToReturn;
    };
})(window);
