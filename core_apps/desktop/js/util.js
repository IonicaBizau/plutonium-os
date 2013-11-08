window.onerror = function () {
    $API.debug(JSON.stringify(arguments));
};

var $appPopoverMenu
   , $appPopover
   , $wallpaper
   , $launcher
   , $appContainer
   , $favLauncher
   , $appTemplate
   , $favAppTemplate;

var installedApps = [
    {
        name: "Files",
        icon: {
            type: "class",
            value: "fa fa-folder-o",
        },
        favorite: true,
        run: "nautilus &"
    },
    {
        name: "Terminal",
        icon: {
            type: "class",
            value: "fa fa-terminal",
        },
        favorite: true,
        run: "gnome-terminal &"
    },
    {
        name: "Github",
        icon: {
            type: "class",
            value: "fa fa-github",
        },
        favorite: true,
        run: "chromium-browser http://github.com &"
    },
    {
        name: "Bitbucket",
        icon: {
            type: "class",
            value: "fa fa-bitbucket",
        },
        favorite: true,
        run: "chromium-browser http://bitbucket.com &"
    },
    {
        name: "Facebook",
        icon: {
            type: "class",
            value: "fa fa-facebook",
        },
        run: "chromium-browser http://facebook.com &"
    },
    {
        name: "Facebook",
        icon: {
            type: "class",
            value: "fa fa-facebook",
        },
        favorite: true,
        run: "chromium-browser http://facebook.com &"
    },
];

/*
 *  This renders an app in UI
 * */
function renderAppInUI (options) {

    var $container = $(options.container);
    var $app       = $(options.template).clone();
    var cApp = options.appObj;

    $app.find("[data-field='name']").text(cApp.name);
    if (cApp.icon.type === "class") {
        $app
          .find("[data-field='icon']")
          .addClass(cApp.icon.value);
    } else {
        $app
          .find("[data-field='icon']")
          .attr("src", cApp.icon.value);
    }

    $app
      .appendTo($container)
      .show()
      .data("appInfo", cApp)
      .on("click", function () {
          var appInfo = $(this).data("appInfo");
          runCommand({
             command: appInfo.run
          });
          $appPopoverMenu.hide("fade");
      });
}

/*
 *  This function runs a bash command via
 *  Johnnys webview
 * */
function runCommand (options) {
    $API.runBash(options.command);
}
