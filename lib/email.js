var mandrill = require('mandrill-api/mandrill');

exports.send = function (options, callback) {

    var apiKey = options.mandrill.apiKey;
    var mandrill_client = new mandrill.Mandrill(apiKey);

    var text = options.text;
    var subject = options.subject;
    var to = options.to;

    var message = {
        "html": "<pre>" + text + "</pre>",
        "subject": subject,
        "from_email": "do-not-reply@contact.me",
        "from_name": "Contact me - Do not reply",
        "to": to
    };

    mandrill_client.messages.send({"message": message}, function(result) {
        callback(null, result);
    }, function(e) {
        callback(e);
    });
};
