var tty = require('tty.js');

var app = tty.createServer({
    shell: 'bash',
    "static": "/home/ionica/Dropbox/_programming/Node/kindly-os/apps/static",
    port: 8080
});

app.get('/foo', function(req, res, next) {
  res.send();
});

app.listen();
