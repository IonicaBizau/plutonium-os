// $API.setWindowState("FULLSCREEN");
$API.setWindowState("MAXIMIZED");
$API.setWindowFlags("UNDECORATED");

$(document).ready(function () {

    $("html").hide().fadeIn(3000);

    var $appPopoverMenu = $(".appPopoverMenu");
    var $appPopover     = $(".appPopover");
    var $wallpaper      = $(".wallpaper");
    var $launcher       = $(".launcher");

    // open app popover
    $appPopover.on("click", function () {
        $appPopoverMenu.stop(true).slideToggle("fade");
    });

    $wallpaper.on("click", function () {
        $appPopoverMenu.hide("fade");
    });
});
