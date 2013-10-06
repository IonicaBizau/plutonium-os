$(document).ready(function () {
    var $windows = $('.window');
    $windows.windows({
        snapping: true,
        snapSpeed: 500,
        snapInterval: 1100,
        onScroll: function(s){},
        onSnapComplete: function($el){},
        onWindowEnter: function($el){}
    });
})
