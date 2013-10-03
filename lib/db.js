// Mongo
var Mongo = require('mongodb');
var MongoServer = Mongo.Server("127.0.0.1", 27017);
var ghDb = new Mongo.Db('contact-me', MongoServer, { safe: true });

var COLLECTION = "followers";
var COL;
var BUSY = false;

function getCol (callback) {
    ghDb.open(function(err, db) {
        if (err) return callback(err);

        // open collection
        db.collection(COLLECTION, function(err, col) {
            if (err) return callback(err);
            COL = col;
            callback();
       });
    });
}

var old_ghDbClose = ghDb.close;
ghDb.close = function () {
    BUSY = false;
    old_ghDbClose.apply(this, arguments);
};

module.exports = {
    find: function (options, callback) {
        processOptions(options, [
            {
                key: "q",
                defaultVal: {}
            },
            {
                key: "o",
                defaultVal: {}
            }
        ]);

        var self = this;
        if (!COL) {
            getCol (function () {
                self.find(options, callback);
            });
            return;
        }

        if (BUSY) {
            self.find.call(self, (options, callback));
            return;
        }

        BUSY = true;
        COL.find(options.q, options.o).toArray(function (err, data) {
            callback(err, data);
            ghDb.close();
        });
    },
    insert: function (options, callback) {
        processOptions(options, [
            {
                key: "q",
                defaultVal: {}
            },
            {
                key: "d",
                defaultVal: {}
            },
            {
                key: "o",
                defaultVal: {}
            }
        ]);

        var self = this;
        if (!COL) {
            getCol (function () {
                self.insert(options, callback);
            });
            return;
        }

        if (BUSY) {
            self.insert.call(self, (options, callback));
            return;
        }

        BUSY = true;
        COL.insert(options.d, options.o, function (err, data) {
            callback(err, data);
            ghDb.close();
        });
    },
    update: function (options, callback) {
        processOptions(options, [
            {
                key: "d",
                defaultVal: {}
            },
            {
                key: "q",
                defaultVal: {}
            },
            {
                key: "o",
                defaultVal: {}
            }
        ]);

        var self = this;
        if (!COL) {
            getCol (function () {
                self.insert(options, callback);
            });
            return;
        }

        if (BUSY) {
            self.insert.call(self, (options, callback));
            return;
        }
        COL.update(options.q, options.d, options.o, function (err, data) {
            callback(err, data);
            ghDb.close();
        });
    },
    remove: function (options, callback) {
        processOptions(options, [
            {
                key: "q",
                defaultVal: {}
            },
            {
                key: "o",
                defaultVal: {}
            }
        ]);

        var self = this;
        if (!COL) {
            getCol (function () {
                self.insert(options, callback);
            });
            return;
        }
        if (BUSY) {
            self.insert.call(self, (options, callback));
            return;
        }
        // insert the user
        BUSY = true;
        COL.remove(options.q, options.o, function (err, data) {
            callback(err, data);
            ghDb.close();
        });
    },
    setCollection: function (newCollection) {
        if (newCollection === COLLECTION) {
            return;
        }
        COLLECTION = newCollection;
        COL = undefined;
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
