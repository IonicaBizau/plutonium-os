$(document).ready(function () {
    // form submit
    $("form").on("submit", function () {

        // build jsonData
        var jsonData = {
            id: location.search.substring(4)
        };

        // get form
        var $form = $(this);

        // get fields
        var $fields = $form.find("[data-field]");
        for (var i = 0; i < $fields.length; ++i) {
            var $field = $($fields[i]);
            var field = $field.attr("data-field");
            // TODO Checkbox?
            var value = $field.val();
            jsonData[field] = value;
        }

        // remove alerts
        $(this).find(".alert").fadeOut(function () {
            $(this).remove();
        });


        // get action url
        var formUrl = $(this).attr("action");

        // start loading
        Loading.start({which: ".loading"});

        // and make the ajax call
        $.ajax({
            // type post
            type: "POST",
            // to url
            url: "/api/sendMessage",
            // with data
            data: jsonData,
            // set the success handler
            success: function (data) {
                // stop loading
                Loading.stop({which: ".loading"});
                // show success message
                showMessage("success", data.output || data, "append", $form);
            },
            // set the error handler
            error: function (data) {
                // get the json response
                data = data.responseJSON;
                // stop loading
                Loading.stop({which: ".loading"});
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
