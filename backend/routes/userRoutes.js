const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const { verifyToken, authorizeRole } = require("../middleware/authMiddleware");

// Admin: Get all users
router.get("/", verifyToken, authorizeRole("admin"), userController.getAllUsers);

// Admin: Get user by ID
router.get("/:id", verifyToken, authorizeRole("admin"), userController.getUserById);

// Admin: Update user role
router.put("/:id/role", verifyToken, authorizeRole("admin"), userController.updateUserRole);

// Admin: Delete user
router.delete("/:id", verifyToken, authorizeRole("admin"), userController.deleteUser);

module.exports = router;