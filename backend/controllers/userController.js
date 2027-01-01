const userModel = require("../models/userModel");

// Get all users
const getAllUsers = (req, res) => {
    userModel.getAllUsers((err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error fetching users" });
        }

        res.status(200).json(results);
    });
};

// Get user by ID
const getUserById = (req, res) => {
    const { id } = req.params;

    userModel.getUserById(id, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error fetching user" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(results[0]);
    });
};

// Update user role
const updateUserRole = (req, res) => {
    const { id } = req.params;
    const { role } = req.body;

    const allowedRoles = ["customer", "staff", "admin"];

    if (!allowedRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid user role" });
    }

    userModel.updateUserRole(id, role, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Error updating user role" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User role updated successfully" });
    });
};

// Delete user
const deleteUser = (req, res) => {
    const { id } = req.params;

    userModel.deleteUser(id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Error deleting user" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser
};
