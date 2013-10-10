// on ready
$(document).ready(function () {

    // show site details
    $(".user-sites").on("click", "li", function () {

        var $li = $(this);

        // get site information
        var cSite = $li.data("info");

        $(".site-details").find("[data-field]").each(function () {
            var func = (["INPUT", "TEXTAREA"].indexOf($(this).prop("tagName")) !== -1) ? "val" : "text";
            var value = cSite[$(this).attr("data-field")];
            if (typeof value === "object") {
                value = JSON.stringify(value);
            }

            $(this)[func](value);
        });

        // prevent default behaviour
        return false;
    });

    // if no hash, redirect to dashboard
    if (!location.hash) {
        location.hash = "#dashboard";
    }

    // show the correct page
    showHashPage();

    // detect hashchange and show page
    $(window).on("hashchange", showHashPage);

    // get all sites
    $.ajax({
        type: "POST",
        url: "/api/getSites",
        data: {
            flat: true
        },
        success: function (data) {

            // get data from data
            data = data.data;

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
                    $(this).text(cSite[$(this).attr("data-field")]);
                });

                // set data info to the jQuery element
                $newSite.data("info", cSite);

                // append the newSite in the temp div
                $divToAppend.append($newSite);
            }

            // and finally update the ui
            $container.find("li:not('.template')").remove();
            $container.append($divToAppend.children());
        },
        error: function (data) {
            alert("Something went wrong:\n\n" + JSON.stringify(data, null, 4));
        },
        dataType: "json"
    });
});
