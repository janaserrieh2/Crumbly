const db = require("../config/db");

// Get all categories
const getAllCategories = (callback) => {
    const sql = "SELECT * FROM categories ORDER BY id DESC";
    db.query(sql, callback);
};

// Get category by ID
const getCategoryById = (id, callback) => {
    const sql = "SELECT * FROM categories WHERE id = ?";
    db.query(sql, [id], callback);
};

// Create category
const createCategory = (name, description, callback) => {
    const sql = "INSERT INTO categories (name, description) VALUES (?, ?)";
    db.query(sql, [name, description], callback);
};

// Update category
const updateCategory = (id, name, description, callback) => {
    const sql = "UPDATE categories SET name = ?, description = ? WHERE id = ?";
    db.query(sql, [name, description, id], callback);
};

// Delete category
const deleteCategory = (id, callback) => {
    const sql = "DELETE FROM categories WHERE id = ?";
    db.query(sql, [id], callback);
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};