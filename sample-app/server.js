var http = require("http");
var static = require('node-static');

// Node static: public_html folder
var file = new(static.Server)('./public');

// Create server
var srv = http.createServer(function(req, res){
    file.serve(req, res);
});

var PORT = process.argv[2] || 8000;
console.log(PORT)
srv.listen(PORT);
