var mongodb = require('mongodb')
var MongoClient = mongodb.MongoClient;

/*
 *  Account creation
 *
 *  1. Connect to MongoHQ
 *  2. Create the account object (username, password, email)
 *  3. Insert it in the collection
 *
 * */
exports.create = function (options, callback) {

    var accounts = CONFIG.accounts;
    var url = "mongodb://" + accounts.username + ":" + accounts.password + "@" + accounts.host + "/" + accounts.db;

    MongoClient.connect(url, function(err, db) {

        if (err) { return callback(err); }

        var collection = db.collection(accounts.collection)

        // create the new account object
        var accountToInsert = {
            username: options.username,
            password: options.password,
            email: options.email
        };
        collection.insert(accountToInsert, callback);
    })
};

/*
 *  Sign in
 *
 *  1. Connect to MongoHQ
 *  2. Create the query (username, password)
 *  3. Find the user in the database
 *
 * */
exports.signin = function (options, callback) {

    var accounts = CONFIG.accounts;
    var url = "mongodb://" + accounts.username + ":" + accounts.password + "@" + accounts.host + "/" + accounts.db;
    console.log(url);

    MongoClient.connect(url, function(err, db) {

        if (err) { return callback(err); }

        var collection = db.collection(accounts.collection)

        var query = {
            username: options.username,
            password: options.password
        };

        collection.findOne(query, callback);
    })
};

/*
 *  Find users
 *
 *  1. Connect to MongoHQ
 *  2. Create the query from options.query
 *  3. Find the users in the database
 *
 * */
exports.list = function (options, callback) {

    options.query = options.query || {};
    options.options = options.options || {};
    options.fields = options.fields || {};

    var accounts = CONFIG.accounts;
    var url = "mongodb://" + accounts.username + ":" + accounts.password + "@" + accounts.host + "/" + accounts.db;

    MongoClient.connect(url, function(err, db) {

        if (err) { return callback(err); }

        var collection = db.collection(accounts.collection)

        collection.find(options.query, options.options, options.fields).toArray(callback);
    })
};
