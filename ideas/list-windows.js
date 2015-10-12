var X, x11 = require('x11');

x11.createClient(function(err, display) {
    X = display.client;
    root = display.screen[0].root;

    X.QueryTree(root, function(err, tree) {
        console.log(tree.children); //output all windows tree
        process.exit();
    });
});
