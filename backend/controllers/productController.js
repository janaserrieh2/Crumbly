const productModel = require("../models/productModel");

// Validate ID
const isValidId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Get all products
const getAllProducts = (req, res) => {
    productModel.getAllProducts((err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching products"
            });
        }

        res.status(200).json(results);
    });
};

// Get product by ID
const getProductById = (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid product ID"
        });
    }

    productModel.getProductById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching product"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(results[0]);
    });
};

// Validate product data
const validateProduct = (data) => {
    const {
        category_id,
        name,
        base_price,
        description,
        image_url,
        is_available
    } = data;

    if (
        !Number.isInteger(Number(category_id)) ||
        Number(category_id) <= 0
    ) {
        return "Valid category ID is required";
    }

    if (
        typeof name !== "string" ||
        !name.trim()
    ) {
        return "Product name is required";
    }

    if (
        base_price === undefined ||
        base_price === null ||
        base_price === "" ||
        !Number.isFinite(Number(base_price)) ||
        Number(base_price) <= 0
    ) {
        return "Base price must be greater than 0";
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== "string"
    ) {
        return "Description must be a string";
    }

    if (
        image_url !== undefined &&
        image_url !== null &&
        typeof image_url !== "string"
    ) {
        return "Image URL must be a string";
    }

    if (
        is_available !== undefined &&
        ![0, 1].includes(Number(is_available))
    ) {
        return "is_available must be 0 or 1";
    }

    return null;
};

// Create product
const createProduct = (req, res) => {
    const {
        category_id,
        name,
        description,
        base_price,
        image_url,
        is_available
    } = req.body;

    const validationError = validateProduct(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const product = {
        category_id: Number(category_id),
        name: name.trim(),
        description: description ? description.trim() : null,
        base_price: Number(base_price),
        image_url: image_url ? image_url.trim() : null,
        is_available: is_available === undefined ? 1 : Number(is_available)
    };

    productModel.createProduct(product, (err, result) => {
        if (err) {
            if (err.code === "ER_NO_REFERENCED_ROW_2") {
                return res.status(400).json({
                    message: "Category does not exist"
                });
            }

            return res.status(500).json({
                message: "Error creating product"
            });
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

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid product ID"
        });
    }

    const validationError = validateProduct(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const {
        category_id,
        name,
        description,
        base_price,
        image_url,
        is_available
    } = req.body;

    const product = {
        category_id: Number(category_id),
        name: name.trim(),
        description: description ? description.trim() : null,
        base_price: Number(base_price),
        image_url: image_url ? image_url.trim() : null,
        is_available: is_available === undefined ? 1 : Number(is_available)
    };

    productModel.updateProduct(id, product, (err, result) => {
        if (err) {
            if (err.code === "ER_NO_REFERENCED_ROW_2") {
                return res.status(400).json({
                    message: "Category does not exist"
                });
            }

            return res.status(500).json({
                message: "Error updating product"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully"
        });
    });
};

// Delete product
const deleteProduct = (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid product ID"
        });
    }

    productModel.deleteProduct(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting product"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
