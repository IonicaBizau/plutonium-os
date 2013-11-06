var installedApps = [
    {
        name: "Github",
        icon: {
            type: "class",
            value: "fa fa-github",
        },
        run: "chormium-browser http://github.com"
    },
    {
        name: "Bitbucket",
        icon: {
            type: "class",
            value: "fa fa-bitbucket",
        },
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
        run: "chormium-browser http://facebook.com"
    },
];

/*
 *  This renders an app in UI
 * */
function renderAppInUI (options) {
    var $container = $(options.container);
    var $app       = $(options.template).clone();
    
    $app.find("[data-field='name']").text(options.appObj.name);
    if (options.appObj.icon.type === "class") {
        $app
          .find("[data-field='icon']")
          .addClass(options.appObj.icon.value);
    } else {
        $app
          .find("[data-field='icon']")
          .attr("src", options.appObj.icon.value);
    }

    $app
      .appendTo($container)
      .show()
      .data("appInfo", options.appObj);
}
