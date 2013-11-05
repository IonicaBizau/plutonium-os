$(document).ready(function () {
    
    var $appPopoverMenu = $(".appPopoverMenu");
    var $appPopover     = $(".appPopover");
    var $wallpaper      = $(".wallpaper");
    var $launcher       = $(".launcher");

    // open app popover
    $appPopover.on("click", function () {
        $appPopoverMenu.toggle("fade");
    });

    $wallpaper.on("click", function () {
        $appPopoverMenu.hide("fade");
    });
});
