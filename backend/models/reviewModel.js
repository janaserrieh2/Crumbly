const db = require("../config/db");

// Get all reviews
const getAllReviews = (callback) => {
    const sql = `
        SELECT reviews.*, users.full_name, products.name AS product_name
        FROM reviews
        JOIN users ON reviews.user_id = users.id
        JOIN products ON reviews.product_id = products.id
        ORDER BY reviews.created_at DESC
    `;

    db.query(sql, callback);
};

// Get reviews by product ID
const getReviewsByProductId = (productId, callback) => {
    const sql = `
        SELECT reviews.*, users.full_name
        FROM reviews
        JOIN users ON reviews.user_id = users.id
        WHERE reviews.product_id = ?
        ORDER BY reviews.created_at DESC
    `;

    db.query(sql, [productId], callback);
};

// Create a review
const createReview = (review, callback) => {
    const sql = `
        INSERT INTO reviews (user_id, product_id, rating, comment)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [
        review.user_id,
        review.product_id,
        review.rating,
        review.comment
    ], callback);
};

// Delete a review
const deleteReview = (id, callback) => {
    const sql = "DELETE FROM reviews WHERE id = ?";

    db.query(sql, [id], callback);
};

module.exports = {
    getAllReviews,
    getReviewsByProductId,
    createReview,
    deleteReview
};