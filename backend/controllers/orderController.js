const orderModel = require("../models/orderModel");
const crypto = require("crypto");

// Get all orders
const getAllOrders = (req, res) => {
    orderModel.getAllOrders((err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving orders"
            });
        }

        res.status(200).json(results);
    });
};

// Get order by ID
const getOrderById = (req, res) => {
    const { id } = req.params;

    orderModel.getOrderById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving order"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (
            req.user.role === "customer" &&
            Number(results[0].user_id) !== Number(req.user.id)
        ) {
            return res.status(403).json({
                message: "You are not allowed to view this order"
            });
        }

        orderModel.getOrderItems(id, (itemsError, items) => {
            if (itemsError) {
                return res.status(500).json({
                    message: "Error retrieving order items"
                });
            }

            res.status(200).json({
                ...results[0],
                items
            });
        });
    });
};

// Create a new order
const createOrder = async (req, res) => {
    try {
        const { items, pickup_date, pickup_time, notes } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Order must contain at least one item"
            });
        }

        if (!pickup_date || !pickup_time) {
            return res.status(400).json({
                message: "Pickup date and time are required"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const {
                product_id,
                quantity,
                size,
                flavor,
                design_details,
                extras
            } = item;

            if (
                !Number.isInteger(Number(product_id)) ||
                Number(product_id) <= 0 ||
                !Number.isInteger(Number(quantity)) ||
                Number(quantity) <= 0
            ) {
                return res.status(400).json({
                    message: "Each item must have a valid product ID and quantity"
                });
            }

            const product = await new Promise((resolve, reject) => {
                orderModel.getProductForOrder(product_id, (err, results) => {
                    if (err) return reject(err);
                    resolve(results[0]);
                });
            });

            if (!product || !product.is_available) {
                return res.status(400).json({
                    message: `Product ${product_id} is not available`
                });
            }

            const unitPrice = Number(product.base_price);
            const subtotal = unitPrice * Number(quantity);

            totalAmount += subtotal;

            orderItems.push({
                product_id: product.id,
                product_name: product.name,
                quantity: Number(quantity),
                size: size || null,
                flavor: flavor || null,
                design_details: design_details || null,
                extras: extras ? JSON.stringify(extras) : null,
                unit_price: unitPrice,
                subtotal
            });
        }

        const orderNumber =
            "CR-" + crypto.randomBytes(4).toString("hex").toUpperCase();

        const order = {
            order_number: orderNumber,
            user_id: req.user.id,
            total_amount: totalAmount,
            pickup_date,
            pickup_time,
            notes: notes || null
        };

        orderModel.createOrder(order, orderItems, (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Error creating order"
                });
            }

            res.status(201).json({
                message: "Order created successfully",
                orderId: result.orderId,
                orderNumber: result.orderNumber,
                totalAmount
            });
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating order"
        });
    }
};

// Update order status
const updateOrderStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "completed",
        "cancelled",
        "rejected"
    ];

    // Validate status
    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid order status"
        });
    }

    // Check if order exists
    orderModel.getOrderById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: "Error retrieving order"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Update status
        orderModel.updateOrderStatus(id, status, (updateError) => {
            if (updateError) {
                return res.status(500).json({
                    message: "Error updating order status"
                });
            }

            res.status(200).json({
                message: "Order status updated successfully",
                orderId: Number(id),
                status
            });
        });
    });
};

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrderStatus
};