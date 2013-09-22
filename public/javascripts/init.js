(function (window) {
    function init () {

        var scriptsToLoad = [
            "/jQuery-contextMenu/jquery.ui.position.js",
            "/jQuery-contextMenu/jquery.contextMenu.js",
            "/javascripts/lib/commands.js",
            "/javascripts/lib/model.js",
            "/javascripts/lib/right-click.js",
            "/javascripts/lib/desktop/settings.js",
            "/javascripts/lib/ui/window.js",
            "/bootstrap/js/bootstrap.min.js"
        ];

        var loaded = 0;

        var i = 0;
        (function scriptLoader (url) {
            loaded = i * 100 / scriptsToLoad.length;
            console.log(loaded);
            if (!url) { return; }
            $.getScript(url, function () {
                scriptLoader(scriptsToLoad[++i]);
            });
        })(scriptsToLoad[i]);
    }

    init();
})(window);
