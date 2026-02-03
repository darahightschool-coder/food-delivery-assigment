const db = require("../config/db");

const Order = {
  create: (data, callback) => {
    const query =
      "INSERT INTO orders (user_id, food_id, quantity, total) VALUES (?, ?, ?, ?)";
    db.query(
      query,
      [data.user_id, data.food_id, data.quantity, data.total],
      callback,
    );
  },

  delete: (id, callback) => {
    const query = "DELETE FROM orders WHERE id = ?";
    db.query(query, [id], (err, result) => {
      callback(err, result);
    });
  },
  getAll: (callback) => {
    const query = "SELECT * FROM orders";
    db.query(query, (err, results) => {
      callback(err, results);
    });
  },
};

module.exports = Order;
