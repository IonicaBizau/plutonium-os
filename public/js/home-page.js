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
});
