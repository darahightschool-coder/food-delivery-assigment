const express = require("express");
const router = express.Router();
const orderController = require("../Controllers/orderController");

// POST: http://localhost:3000/api/orders
router.post("/", orderController.placeOrder);

// DELETE: http://localhost:3000/api/orders/:id
router.delete("/:id", orderController.deleteOrder);
// router.get("/", orderController.getAllOrders);
router.get("/", orderController.getAllOrders);
module.exports = router;
