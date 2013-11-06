var installedApps = [
    {
        name: "Files",
        icon: {
            type: "class",
            value: "fa fa-folder-o",
        },
        favorite: true,
        run: "nautilus"
    },
    {
        name: "Github",
        icon: {
            type: "class",
            value: "fa fa-github",
        },
        favorite: true,
        run: "chormium-browser http://github.com"
    },
    {
        name: "Bitbucket",
        icon: {
            type: "class",
            value: "fa fa-bitbucket",
        },
        favorite: true,
        run: "chormium-browser http://bitbucket.com"
    },
    {
        name: "Facebook",
        icon: {
            type: "class",
            value: "fa fa-facebook",
        },
        run: "chormium-browser http://facebook.com"
    },
    {
        name: "Facebook",
        icon: {
            type: "class",
            value: "fa fa-facebook",
        },
        favorite: true,
        run: "chormium-browser http://facebook.com"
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
      });

    if (cApp.favorite) {
        var $favApp = $(options.favTemplate).clone();
        // TODO Support img path
        $favApp
            .addClass(cApp.icon.value)
            .appendTo($(options.favLauncher)).show()
            .data("appInfo", cApp)
            .on("click", function () {
                var appInfo = $(this).data("appInfo");
                runCommand({
                   command: appInfo.run
                });
            });
    }
}

/*
 *  This function runs a bash command via
 *  Johnnys webview
 * */
function runCommand (options) {
    console.log("> Running", options);
    console.log("Warning: Run command is not implemented yet.");
}
