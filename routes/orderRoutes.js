const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { validateOrder } = require("../middleware/validator");

router.post("/", authMiddleware, validateOrder, orderController.createOrder);
router.get("/", authMiddleware, orderController.getMyOrders);
router.get("/all", authMiddleware, adminMiddleware, orderController.getAllOrders);
router.get("/:id", authMiddleware, orderController.getOrderById);
router.put("/:id", authMiddleware, adminMiddleware, orderController.updateOrderStatus);
router.delete("/:id", authMiddleware, orderController.cancelOrder);

module.exports = router;
