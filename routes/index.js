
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
