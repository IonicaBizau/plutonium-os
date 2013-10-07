$(document).ready(function(){
    $(".main").onepage_scroll({
        sectionContainer: "section"
    });

    $(".back").on("click", function () {
        $(".onepage-pagination > li > a").first().click();
        return false;
    });

    lettering($("h6.lettering").get(0));
});
