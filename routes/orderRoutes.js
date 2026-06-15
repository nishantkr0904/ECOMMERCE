const express = require("express");
const {
  createOrder,
  getOrders,
  getOrderById,
  getOrdersByUser,
} = require("../controllers/orderController");

const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/user/:userId", getOrdersByUser);
router.get("/:id", getOrderById);

module.exports = router;
