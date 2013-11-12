// on ready
$(document).ready(function () {

    // constants
    var INSERT_SITE_URL = "/api/insertSite";
    var UPDATE_SITE_URL = "/api/updateSite";
    var $INSERT_UPDATE_SITE_FORM = $("form.insert-update-site");

    // stop details loading
    Loading.stop({which: ".overlays > .details-loading"});

    // show "select a site" div
    $(".select-site").show();
    $(".site-details").hide();

    // form submit
    $("form").on("submit", function () {

        // serialize array
        var data = $(this).serializeArray();
        // convert it to object
        var jsonData = {};
        for (var i = 0; i < data.length; ++i) {
            jsonData[data[i].name] = data[i].value;
        }

        // remove alerts
        $(this).find(".alert").remove();

        // get form
        var $form = $(this);

        // get action url
        var formUrl = $(this).attr("action");

        // start loading
        Loading.start({which: ".overlays > .details-loading"});

        // and make the ajax call
        $.ajax({
            // type post
            type: "POST",

            // to url
            url: formUrl,

            // with data
            data: jsonData,

            // set the success handler
            success: function (data) {
                // show success message
                showMessage("success", data.output || data, "prepend", $form);

                // stop details spinner
                Loading.stop({which: ".overlays > .details-loading"});
                
                // animate to the error
                $(".right-container").animate({scrollTop:0}, 400);
            },

            // set the error handler
            error: function (data) {

                // get the json response
                data = data.responseJSON;

                // and show message
                showMessage("danger", data.error || data, "prepend", $form);

                // animate to the error
                $(".right-container").animate({scrollTop:0}, 400);

                // stop details spinner
                Loading.stop({which: ".overlays > .details-loading"});
            },

            // with data type: json
            dataType: "json"
        });

        // and prevent default browser behaviour
        return false;
    });

    // show site details
    $(".user-sites").on("click", "li", function () {

        var $li = $(this);

        $(".user-sites li").removeClass("active");
        $li.addClass("active");

        // get site information
        var cSite = $li.data("info") || {};

        $(".site-details").show();
        $(".select-site").hide();

        // show only the correct divs
        $(".insert-site").hide();
        $(".update-site").show();

        // and update the action url
        $INSERT_UPDATE_SITE_FORM.attr("action", UPDATE_SITE_URL);

        // fill the form
        $(".site-details").find("[data-field]").each(function () {
            // set func value: "text" or "val"
            var func = (["INPUT", "TEXTAREA"].indexOf($(this).prop("tagName")) !== -1) ? "val" : "text";
            // get the value
            var value = cSite[$(this).attr("data-field")] || "";
            // if value is an object
            if (typeof value === "object") {
                // stringify it
                value = JSON.stringify(value);
            }

            // and set the value in UI
            $(this)[func](value);
        });

        // set the embed code
        // create iframe
        var $iframe = $("<iframe>");
        // add class
        $iframe.addClass("contact-me-iframe");
        // set text
        $iframe.text("This browser doesn't support iframe.");
        // set src
        $iframe.attr("src", location.origin + "/api/embed?id=" + cSite._id);
        // and get its html
        $(".embed-code").val($iframe[0].outerHTML);

        // prevent default behaviour
        return false;
    });

    // show site details
    $(".user-sites").on("click", "li.add-site", function () {

        var $siteDetails = $(".site-details");

        // empty the values of the data-field inputs
        $siteDetails.find("[data-field]").val("")

        // set the title
        $("[data-field='basic.label']", $siteDetails).text("Add a new site");

        // show only the correct divs
        $(".update-site").hide();
        $(".insert-site").show();

        // and update the action url
        $INSERT_UPDATE_SITE_FORM.attr("action", INSERT_SITE_URL);

        // prevent default behaviour
        return false;
    });

    // delete site
    $(".site-details .btn-delete").on("click", function () {

        // get the form
        var $form = $(this).closest("form");

        // update UI
        Loading.start({which: ".overlays > .details-loading"});

        // remove alerts
        $form.find(".alert").remove();

        // ajax call
        $.ajax({
            // type post
            type: "POST",
            // to url
            url: "/api/deleteSite",
            // with data
            data: {
                id: $("[data-field='_id']").val()
            },
            // set the success handler
            success: function (data) {
                // show success message
                showMessage("success", data.output || data, "append", $form);

                // stop details spinner
                Loading.stop({which: ".overlays > .details-loading"});
            },
            // set the error handler
            error: function (data) {
                // get the json response
                data = data.responseJSON;
                // and show message
                showMessage("danger", data.error || data, "append", $form);
                // stop details spinner
                Loading.stop({which: ".overlays > .details-loading"});
            },
            // with data type: json
            dataType: "json"
        });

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

    // show spinner
    Loading.start({which: ".overlays > .sidebar-loading"});

    // get all sites
    $.ajax({
        type: "POST",
        url: "/api/getSites",
        data: {
            flat: true
        },
        success: function (data) {

            // hide spinner
            Loading.stop({which: ".overlays > .sidebar-loading"});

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
                var $newSite = $template.clone().removeClass("template hide remove-ignore");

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
            $container.find("li:not('.remove-ignore')").remove();
            $container.prepend($divToAppend.children());
        },
        error: function (data) {
            // hide spinner
            Loading.stop({which: ".overlays > .sidebar-loading"});

            // show the error
            alert("Something went wrong:\n\n" + JSON.stringify(data, null, 4));
        },
        dataType: "json"
    });
});
