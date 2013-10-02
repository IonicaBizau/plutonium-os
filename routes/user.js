var Account = require("../database/account");
var Request = require("request");
var Querystring = require("querystring");

exports.login = function (req, res) {
    var objToRender = {
        title: 'Login',
        description: 'Enter the login credentials',
        layout: "layout_login",
        errors: []
    };

    if (req.session.userData) {
        return res.redirect("/user");
    }

    if (req.method === "POST") {
        var username = req.body.username;
        var password = req.body.password;

        if (!username || !password) {
            objToRender.errors.push("Missing username or password.");
            return res.render('login', objToRender);
        }

        Account.signin({
            username: username,
            password: password
        }, function (err, user) {

            if (err) {
                err = JSON.stringify(err);
                objToRender.errors.push(err);
                return res.render('login', objToRender);
            }

            if (!user) {
                objToRender.errors.push("Wrong password or username");
                return res.render('login', objToRender);
            }

            req.session.userData = user;
            res.redirect("/?" + Querystring.stringify({"success": "Successfully signed in"}));
        });

        return;
    }

    res.render('login', objToRender);
};

exports.logout = function (req, res) {
    res.end("Not yet implemented.");
};

exports.signup = function (req, res) {
    var objToRender = {
        title: 'Creare cont',
        description: '',
        layout: "layout_signup",
        errors: []
    };

    if (req.method === "POST") {
        var username = req.body.username;
        var password = req.body.password;
        var email = req.body.email;

        if (!username || !password || !email) {
            objToRender.errors.push("Missing username, email or password.");
            return res.render('signup', objToRender);
        }

        Account.list({
            query: {
                $or: [
                    { username: username },
                    { email: email }
                ]
            }
        }, function (err, users) {

            if (err) {
                err = JSON.stringify(err);
                objToRender.errors.push(err);
                return res.render('signup', objToRender);
            }

            if (users.length) {
                objToRender.errors.push("There is already a user registered with this email address.");
                return res.render('signup', objToRender);
            }

            Account.create({
                username: username,
                email: email,
                password: password
            }, function (err, user) {
                if (err) {
                    err = JSON.stringify(err);
                    objToRender.errors.push(err);
                    return res.render('signup', objToRender);
                }

                if (!user) {
                    objToRender.errors.push("Wrong password or username");
                    return res.render('signup', objToRender);
                }

                res.redirect("/?" + Querystring.stringify({"success": "Successfully created your account."}));
            });
        });

        return;
    }

    res.render('signup', objToRender);
};
