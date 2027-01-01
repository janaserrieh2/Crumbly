const categoryModel = require("../models/categoryModel");

// Validate ID
const isValidId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// Get all categories
const getAllCategories = (req, res) => {
    categoryModel.getAllCategories((err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching categories"
            });
        }

        res.status(200).json(results);
    });
};

// Get category by ID
const getCategoryById = (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid category ID"
        });
    }

    categoryModel.getCategoryById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error fetching category"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json(results[0]);
    });
};

// Create category
const createCategory = (req, res) => {
    const { name, description } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    categoryModel.createCategory(
        name.trim(),
        typeof description === "string" && description.trim()
            ? description.trim()
            : null,
        (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Category already exists"
                    });
                }

                return res.status(500).json({
                    message: "Error creating category"
                });
            }

            res.status(201).json({
                message: "Category created successfully",
                id: result.insertId
            });
        }
    );
};

// Update category
const updateCategory = (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid category ID"
        });
    }

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    categoryModel.updateCategory(
        id,
        name.trim(),
        typeof description === "string" && description.trim()
            ? description.trim()
            : null,
        (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Category name already exists"
                    });
                }

                return res.status(500).json({
                    message: "Error updating category"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Category not found"
                });
            }

            res.status(200).json({
                message: "Category updated successfully"
            });
        }
    );
};

// Delete category
const deleteCategory = (req, res) => {
    const { id } = req.params;

    if (!isValidId(id)) {
        return res.status(400).json({
            message: "Invalid category ID"
        });
    }

    categoryModel.deleteCategory(id, (err, result) => {
        if (err) {
            if (err.code === "ER_ROW_IS_REFERENCED_2") {
                return res.status(409).json({
                    message: "Cannot delete category because it has products"
                });
            }

            return res.status(500).json({
                message: "Error deleting category"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category deleted successfully"
        });
    });
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};