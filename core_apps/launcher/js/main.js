// BAT.setWindowState("FULLSCREEN");
// BAT.setWindowState("MAXIMIZED");
// BAT.setWindowFlags("UNDECORATED");
var SCREEN_SIZE     = BAT.getScreenSize();
var WINDOW_WIDTH    = SCREEN_SIZE.width;
var WINDOW_HEIGHT   = 60;
var WINDOW_TOP      = SCREEN_SIZE.height - WINDOW_HEIGHT;

BAT.debug(WINDOW_HEIGHT);
BAT.debug(WINDOW_WIDTH);
BAT.debug(WINDOW_TOP);
BAT.resize(WINDOW_WIDTH, WINDOW_HEIGHT);
BAT.setWindowPosition(0, WINDOW_TOP);

$(document).ready(function () {

    $(document).on('dragstart', "img", function(event) { event.preventDefault(); });
    $("html").hide().fadeIn(3000);

    $appPopoverMenu      = $(".appPopoverMenu");
    $appPopover         = $(".appPopover");
    $wallpaper          = $(".wallpaper");
    $launcher           = $(".launcher");
    $appContainer       = $(".apps", $appPopoverMenu);
    $favLauncher        = $(".favoriteApps", $launcher);
    $appTemplate        = $(".template", $appContainer).hide().removeClass("template");
    $favAppTemplate     = $(".template", $favLauncher).hide().removeClass("template");

    // open app popover
    $appPopover.on("click", function () {
        $appPopoverMenu.stop(true).slideToggle("fade");
    });

    $wallpaper.on("click", function () {
        $appPopoverMenu.hide("fade");
    });

    for (var i = 0; i < installedApps.length; ++i) {
        var cApp = installedApps[i];

        renderAppInUI({
            appObj: cApp,
            container: $appContainer,
            template: $appTemplate
        });

        if (cApp.favorite) {
            renderAppInUI({
                appObj: cApp,
                container: $favLauncher,
                template: $favAppTemplate
            });
        }
    }

    var $time = $(".time");
    var $date = $(".date");
    setInterval(function () {
        var Now  = new Date();
        var time = Now.toTimeString().substring(0, 8);
        var date = Now.toDateString();

        $time.text(time);
        $date.text(date);
    }, 1000);
});
