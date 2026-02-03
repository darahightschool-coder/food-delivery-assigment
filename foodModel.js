const db = require("../config/db");

const Food = {
  getAll: (callback) => {
    db.query("SELECT * FROM foods", callback);
  },
};

module.exports = Food;
