/*
 *  Desktop
 * */
exports.index = function(req, res) {
    res.render("index");
};

exports.api = function (req, res) {
    res.end("Test");
};
