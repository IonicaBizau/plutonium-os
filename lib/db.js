// Mongo
var mongodb = require('mongodb')
var MongoClient = mongodb.MongoClient;

module.exports = {
    // find
    find: function (options, callback) {

        // process options
        processOptions(options, [
            { key: "q",     defaultVal: {} },
            { key: "o",     defaultVal: {} },
            { key: "db",   defaultVal: "" }
        ]);

        // get db from CONFIG[options.db]
        var db = CONFIG[options.db];
        if (!db) { return callback("Cannot find database in CONFIG."); }

        // set url
        var url = "mongodb://" + db.username + ":" + db.password + "@" + db.host + "/" + db.name;
        console.log(url);

        // and connect
        MongoClient.connect(url, function(err, database) {

            // handle error
            if (err) { return callback(err); }

            // get collection
            var collection = database.collection(db.collection)

            // and finally, find
            collection.find(options.q, options.o).toArray(callback);
        });
    },
    // insert
    insert: function (options, callback) {

        // process options
        processOptions(options, [
            { key: "d",     defaultVal: {} },
            { key: "db",   defaultVal: "" }
        ]);

        // get db from CONFIG[options.db]
        var db = CONFIG[options.db];
        if (!db) { return callback("Cannot find database in CONFIG."); }

        // set url
        var url = "mongodb://" + db.username + ":" + db.password + "@" + db.host + "/" + db.name;

        // and connect
        MongoClient.connect(url, function(err, database) {

            // handle error
            if (err) { return callback(err); }

            // get collection
            var collection = database.collection(db.collection)

            // and finally, insert something there
            collection.insert(options.d, callback);
        });
    },
    // update
    update: function (options, callback) {

        // process options
        processOptions(options, [
            { key: "q",     defaultVal: {} },
            { key: "o",     defaultVal: {} },
            { key: "d",     defaultVal: {} },
            { key: "db",   defaultVal: "" }
        ]);

        // get db from CONFIG[options.db]
        var db = CONFIG[options.db];
        if (!db) { return callback("Cannot find database in CONFIG."); }

        // set url
        var url = "mongodb://" + db.username + ":" + db.password + "@" + db.host + "/" + db.name;

        // and connect
        MongoClient.connect(url, function(err, database) {

            // handle error
            if (err) { return callback(err); }

            // get collection
            var collection = database.collection(db.collection)

            // and finally, update something there
            collection.update(options.q, options.d, options.o, callback);
        });
    },
    // remove
    remove: function (options, callback) {

        // process options
        processOptions(options, [
            { key: "q",     defaultVal: {} },
            { key: "db",   defaultVal: "" }
        ]);

        // get db from CONFIG[options.db]
        var db = CONFIG[options.db];
        if (!db) { return callback("Cannot find database in CONFIG."); }

        // set url
        var url = "mongodb://" + db.username + ":" + db.password + "@" + db.host + "/" + db.name;

        // and connect
        MongoClient.connect(url, function(err, database) {

            // handle error
            if (err) { return callback(err); }

            // get collection
            var collection = database.collection(db.collection)

            // and finally, remove something
            collection.remove(options.q, callback);
        });
    }
};

function processOptions (options, fields) {

    fields = fields || [];

    for (var i = 0; i < fields.length; ++i) {
        var cField = fields[i];
        var defaultVal = cField.defaultVal;
        var key = cField.key;

        options[key] = options[key] || defaultVal;
    }
}
