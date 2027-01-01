const productModel = require("../models/productModel");

// Get all products
const getAllProducts = (req, res) => {
    productModel.getAllProducts((err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error fetching products" });
        }

        res.status(200).json(results);
    });
};

// Get product by ID
const getProductById = (req, res) => {
    const { id } = req.params;

    productModel.getProductById(id, (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error fetching product" });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(results[0]);
    });
};

// Create product
const createProduct = (req, res) => {
    const { category_id, name, description, base_price, image_url, is_available } = req.body;

    if (!category_id || !Number.isInteger(Number(category_id))) {
        return res.status(400).json({ message: "Valid category ID is required" });
    }

    if (!name || !name.trim()) {
        return res.status(400).json({ message: "Product name is required" });
    }

    if (base_price === undefined || isNaN(base_price) || Number(base_price) <= 0) {
        return res.status(400).json({ message: "Base price must be greater than 0" });
    }

    const product = {
        category_id: Number(category_id),
        name: name.trim(),
        description: description || null,
        base_price: Number(base_price),
        image_url: image_url || null,
        is_available: is_available === undefined ? 1 : Number(is_available)
    };

    if (![0, 1].includes(product.is_available)) {
        return res.status(400).json({ message: "is_available must be 0 or 1" });
    }

    productModel.createProduct(product, (err, result) => {
        if (err) {
            if (err.code === "ER_NO_REFERENCED_ROW_2") {
                return res.status(400).json({ message: "Category does not exist" });
            }

            return res.status(500).json({ message: "Error creating product" });
        }

        res.status(201).json({
            message: "Product created successfully",
            id: result.insertId
        });
    });
};

// Update product
const updateProduct = (req, res) => {
    const { id } = req.params;
    const { category_id, name, description, base_price, image_url, is_available } = req.body;

    if (!category_id || !Number.isInteger(Number(category_id))) {
        return res.status(400).json({ message: "Valid category ID is required" });
    }

    if (!name || !name.trim()) {
        return res.status(400).json({ message: "Product name is required" });
    }

    if (base_price === undefined || isNaN(base_price) || Number(base_price) <= 0) {
        return res.status(400).json({ message: "Base price must be greater than 0" });
    }

    const product = {
        category_id: Number(category_id),
        name: name.trim(),
        description: description || null,
        base_price: Number(base_price),
        image_url: image_url || null,
        is_available: is_available === undefined ? 1 : Number(is_available)
    };

    if (![0, 1].includes(product.is_available)) {
        return res.status(400).json({ message: "is_available must be 0 or 1" });
    }

    productModel.updateProduct(id, product, (err, result) => {
        if (err) {
            if (err.code === "ER_NO_REFERENCED_ROW_2") {
                return res.status(400).json({ message: "Category does not exist" });
            }

            return res.status(500).json({ message: "Error updating product" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product updated successfully" });
    });
};

// Delete product
const deleteProduct = (req, res) => {
    const { id } = req.params;

    productModel.deleteProduct(id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Error deleting product" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};