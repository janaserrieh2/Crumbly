const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const { verifyToken, authorizeRole } = require("../middleware/authMiddleware");

// Create order (logged-in customers)
router.post(
    "/",
    verifyToken,
    authorizeRole("customer"),
    orderController.createOrder
);

// Get all orders (staff and admin)
router.get(
    "/",
    verifyToken,
    authorizeRole("staff", "admin"),
    orderController.getAllOrders
);

// Get order by ID
router.get(
    "/:id",
    verifyToken,
    orderController.getOrderById
);

// Update order status (staff and admin)
router.put(
    "/:id/status",
    verifyToken,
    authorizeRole("staff", "admin"),
    orderController.updateOrderStatus
);

module.exports = router;