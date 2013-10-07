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

        var data = $(this).serializeArray();
        var jsonData = {};
        for (var i = 0; i < data.length; ++i) {
            jsonData[data[i].name] = data[i].value;
        }

        $(this).find(".alert").remove();

        var $form = $(this);
        var formUrl = $(this).attr("action");
        $.ajax({
            type: "POST",
            url: formUrl,
            data: jsonData,
            success: function (data) {
                if (formUrl === "/api/register") {
                    $(".main").moveDown();
                   //  $form.fadeOut(function () {
                   //      $(this).remove();
                   //  });
                }

                showMessage("success", data.output || data, "append", $form);
            },
            error: function (data) {
                data = data.responseJSON;
                showMessage("danger", data.error || data, "append", $form);
            },
            dataType: "json"
        });
        return false;
    });

    function showMessage (type, message, how, where) {
        var tmplClass = "alert-" + type + "-template";
        var $alertClone = $("." + tmplClass).clone().removeClass(tmplClass + " hide");
        $alertClone.find(".message").text(message);
        where[how]($alertClone);
        $alertClone.hide().fadeIn();
        return $alertClone;
    }
});
