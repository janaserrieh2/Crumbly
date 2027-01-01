const db = require("../config/db");

// Get all users
const getAllUsers = (callback) => {
    const sql = `
        SELECT id, full_name, email, phone, role, created_at
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, callback);
};

// Get user by ID
const getUserById = (id, callback) => {
    const sql = `
        SELECT id, full_name, email, phone, role, created_at
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [id], callback);
};

// Update user role
const updateUserRole = (id, role, callback) => {
    const sql = "UPDATE users SET role = ? WHERE id = ?";
    db.query(sql, [role, id], callback);
};

// Delete user
const deleteUser = (id, callback) => {
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [id], callback);
};

module.exports = {
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser
};