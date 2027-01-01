const reviewModel = require("../models/reviewModel");

// Get all reviews
const getAllReviews = (req, res) => {
    reviewModel.getAllReviews((err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving reviews"
            });
        }

        res.status(200).json(results);
    });
};

// Get reviews by product ID
const getReviewsByProductId = (req, res) => {
    const productId = req.params.productId;

    reviewModel.getReviewsByProductId(productId, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving product reviews"
            });
        }

        res.status(200).json(results);
    });
};

// Create a review
const createReview = (req, res) => {
    const { product_id, rating, comment } = req.body;

    if (!product_id || !rating) {
        return res.status(400).json({
            message: "Product ID and rating are required"
        });
    }

    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
        return res.status(400).json({
            message: "Rating must be an integer between 1 and 5"
        });
    }

    if (!Number.isInteger(Number(product_id)) || product_id <= 0) {
        return res.status(400).json({
            message: "Invalid product ID"
        });
    }

    const review = {
        user_id: req.user.id,
        product_id,
        rating,
        comment: comment || null
    };

    reviewModel.createReview(review, (err, result) => {
        if (err) {
            if (err.code === "ER_NO_REFERENCED_ROW_2") {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            return res.status(500).json({
                message: "Error creating review"
            });
        }

        res.status(201).json({
            message: "Review created successfully",
            reviewId: result.insertId
        });
    });
};

// Delete a review
const deleteReview = (req, res) => {
    const id = req.params.id;

    reviewModel.deleteReview(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error deleting review"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            message: "Review deleted successfully"
        });
    });
};

module.exports = {
    getAllReviews,
    getReviewsByProductId,
    createReview,
    deleteReview
};