const Order = require("../model/orderModel");

exports.placeOrder = (req, res) => {
  const { user_id, food_id, quantity, total } = req.body;
  Order.create({ user_id, food_id, quantity, total }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Order placed!", orderId: result.insertId });
  });
};

exports.deleteOrder = (req, res) => {
  const orderId = req.params.id; // Get ID from URL
  Order.delete(orderId, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order not found!" });
    }
    res.json({ message: "Order deleted successfully!" });
  });
};
exports.getAllOrders = (req, res) => {
  Order.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};
