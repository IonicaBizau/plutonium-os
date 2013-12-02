$(document).on("ready", function () {

    var $editTextarea = $(".editTextarea");
    var socket = io.connect('//localhost:8080');

    socket.on('editUpdate', function(data) {
        $editTextarea.val(data.text || "");
    });
});
