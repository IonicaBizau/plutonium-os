
/*
 * GET home page.
 */

exports.index = function(req, res){
    var objToRender = {
        title: 'Contact me',
        description: '',
        success: []
    };

    if (req.query.success) {
        objToRender.success = [req.query.success] || [];
    }

    res.render('index', objToRender);
};

exports.user = function(req, res){
    // TODO Logged in?
    var objToRender = {
    };

    res.render('userview', objToRender);
};
