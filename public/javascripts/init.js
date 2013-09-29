(function (window) {
    function init () {

        var scriptsToLoad = [
            "/javascripts/jquery-ui.js",
            "/jQuery-contextMenu/jquery.contextMenu.js",
            "/javascripts/lib/commands.js",
            "/javascripts/lib/model.js",
            "/javascripts/lib/right-click.js",
            "/javascripts/lib/desktop/settings.js",
            "/javascripts/lib/desktop/terminal.js",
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

        jQuery.extend({
           getScript: function(url, callback) {
              var head = document.getElementsByTagName("head")[0];
              var script = document.createElement("script");
              script.src = url;

              // Handle Script loading
              {
                 var done = false;

                 // Attach handlers for all browsers
                 script.onload = script.onreadystatechange = function(){
                    if ( !done && (!this.readyState ||
                          this.readyState == "loaded" || this.readyState == "complete") ) {
                       done = true;
                       if (callback)
                          callback();

                       // Handle memory leak in IE
                       script.onload = script.onreadystatechange = null;
                    }
                 };
              }

              head.appendChild(script);

              // We handle everything using the script element injection
              return undefined;
           },
        });
    }

    init();
})(window);
