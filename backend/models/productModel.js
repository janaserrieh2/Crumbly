const db = require("../config/db");

// Get all products
const getAllProducts = (callback) => {
    const sql = `
        SELECT products.*, categories.name AS category_name
        FROM products
        JOIN categories ON products.category_id = categories.id
        ORDER BY products.id DESC
    `;

    db.query(sql, callback);
};

// Get product by ID
const getProductById = (id, callback) => {
    const sql = `
        SELECT products.*, categories.name AS category_name
        FROM products
        JOIN categories ON products.category_id = categories.id
        WHERE products.id = ?
    `;

    db.query(sql, [id], callback);
};

// Create product
const createProduct = (product, callback) => {
    const sql = `
        INSERT INTO products
        (category_id, name, description, base_price, image_url, is_available)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        product.category_id,
        product.name,
        product.description,
        product.base_price,
        product.image_url,
        product.is_available
    ], callback);
};

// Update product
const updateProduct = (id, product, callback) => {
    const sql = `
        UPDATE products
        SET category_id = ?, name = ?, description = ?,
            base_price = ?, image_url = ?, is_available = ?
        WHERE id = ?
    `;

    db.query(sql, [
        product.category_id,
        product.name,
        product.description,
        product.base_price,
        product.image_url,
        product.is_available,
        id
    ], callback);
};

// Delete product
const deleteProduct = (id, callback) => {
    const sql = "DELETE FROM products WHERE id = ?";
    db.query(sql, [id], callback);
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};