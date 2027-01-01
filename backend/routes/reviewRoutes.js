const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const { verifyToken, authorizeRole } = require("../middleware/authMiddleware");

// Get all reviews (staff and admin)
router.get(
    "/",
    verifyToken,
    authorizeRole("staff", "admin"),
    reviewController.getAllReviews
);

// Get reviews for a specific product (public)
router.get(
    "/product/:productId",
    reviewController.getReviewsByProductId
);

// Create review (customers only)
router.post(
    "/",
    verifyToken,
    authorizeRole("customer"),
    reviewController.createReview
);

// Delete review (admin only)
router.delete(
    "/:id",
    verifyToken,
    authorizeRole("admin"),
    reviewController.deleteReview
);

module.exports = router;