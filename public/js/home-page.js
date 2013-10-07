$(document).ready(function(){
    $(".main").onepage_scroll();

    $(".back").on("click", function () {
        $(".onepage-pagination > li > a").first().click();
        return false;
    });

    // TODO Menu instead
    $(".back a").on("click", function () {
        var index = $("section[data-hash='" + $(this).attr("href") + "']").index();
        $(".onepage-pagination > li:eq(" + index + ") > a").click();
        return false;
    });

    // set lettering
    lettering($("h6.lettering").get(0));
});
