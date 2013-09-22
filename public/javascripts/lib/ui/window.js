(function (window) {

    window.kindly_os = window.kindly_os || {};
    window.kindly_os.KindlyWindow = function (options) {
        var $newWindow = $("<div>").addClass("kindly-window");

        var $windowBar = $("<div>").addClass("window-bar");
        var $buttons = $("<div>").addClass("window-buttons");
        $buttons.append("<i class='icon-remove'></i>");
        // TODO Window buttons
        $windowBar.append($buttons);

        var $title = $("<div>").addClass("window-title");
        $title.html(options.title);
        $windowBar.append($title);

        var $windowBody = $("<div>").addClass("window-body");
        $windowBody.html(options.body);

        $newWindow.append($windowBar);
        $newWindow.append($windowBody);

        $newWindow.draggable();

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
                return objToReturn;
            },
            remove: function () {
                // TODO Animation
                $newWindow.remove();
            }
        };

        return objToReturn;
    };
})(window);
