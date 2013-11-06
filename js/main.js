// $API.setWindowState("FULLSCREEN");
$API.setWindowState("MAXIMIZED");
$API.setWindowFlags("UNDECORATED");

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
});
