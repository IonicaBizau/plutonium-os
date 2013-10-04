// on ready
$(document).ready(function () {
    // get all sites
    $.ajax({
        type: "POST",
        url: "/api/getSites",
        data: {
            // TODO Logged user object id to string
            user: "..."
        },
        success: function (data) {
            // set container
            var $container   = $(".user-sites"),
            // template
                $template    = $container.find(".template"),
            // and a temp jQuery div
                $divToAppend = $("<div>");

            // each site object
            for (var i = 0; i < data.length; ++i) {

                // clone template
                var $newSite = $template.clone().removeClass("template hide");

                // set cSite
                var cSite = data[i];

                // each data-field
                $newSite.find("[data-field]").each(function () {
                    // set text with the value from site object
                    $(this).text(findValue(cSite, $(this).attr("data-field")));
                });

                // append the newSite in the temp div
                $divToAppend.append($newSite);
            }

            // and finally update the ui
            $container.find("li:not('.template')").remove();
            $container.append($divToAppend.children());
        },
        dataType: "json"
    });
});
