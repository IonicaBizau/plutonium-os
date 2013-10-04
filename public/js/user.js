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
            var $container   = $(".user-sites"),
                $template    = $container.find(".template"),
                $divToAppend = $("<div>");

            for (var i = 0; i < data.length; ++i) {
                var $newSite = $template.clone().removeClass("template hide");
                var cSite = data[i];

                $newSite.find("[data-field]").each(function () {
                    $(this).text(findValue(cSite, $(this).attr("data-field")));
                });

                $divToAppend.append($newSite);
            }

            $container.find("li:not('.template')").remove();
            $container.append($divToAppend.children());
        },
        dataType: "json"
    });
});
