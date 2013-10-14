$(document).ready(function(){
    // initialize onepage_scroll
    $(".main").onepage_scroll();

    // click on the top menu items
    $(".menu a").on("click", function () {

        // get the index of the section with this hash
        var index = $("section[data-hash='" + $(this).attr("href") + "']").index();

        // and click the item from the pagination
        $(".onepage-pagination > li:eq(" + index + ") > a").click();

        // and prevent default
        return false;
    });

    // set lettering
    lettering($("h6.lettering").get(0));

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

                // go to the login side
                if (formUrl === "/api/register") {
                    $(".main").moveDown();
                }

                // after login redirect
                if (formUrl === "/api/login") {
                    location = "/user#dashboard";
                }

                // after logout redirect
                if (formUrl === "/api/logout") {
                    location = "/";
                }

                // show success message
                showMessage("success", data.output || data, "append", $form);
            },
            // set the error handler
            error: function (data) {
                // get the json response
                data = data.responseJSON;
                // and show message
                showMessage("danger", data.error || data, "append", $form);
            },
            // with data type: json
            dataType: "json"
        });

        // and prevent default browser behaviour
        return false;
    });
});
