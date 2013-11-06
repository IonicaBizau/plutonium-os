// $API.setWindowState("FULLSCREEN");
$API.setWindowState("MAXIMIZED");
$API.setWindowFlags("UNDECORATED");

$(document).ready(function () {

    $("html").hide().fadeIn(3000);

    var $appPopoverMenu = $(".appPopoverMenu");
    var $appPopover     = $(".appPopover");
    var $wallpaper      = $(".wallpaper");
    var $launcher       = $(".launcher");
    var $appContainer   = $(".apps", $appPopoverMenu);
    var $appTemplate    = $(".template", $appContainer).hide().removeClass("template");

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
    }
});
