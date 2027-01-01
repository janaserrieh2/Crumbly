const db = require("../config/db");

// Get all orders
const getAllOrders = (callback) => {
    const sql = `
        SELECT orders.*, users.full_name, users.email
        FROM orders
        JOIN users ON orders.user_id = users.id
        ORDER BY orders.created_at DESC
    `;

    db.query(sql, callback);
};

// Get order by ID
const getOrderById = (id, callback) => {
    const sql = `
        SELECT orders.*, users.full_name, users.email
        FROM orders
        JOIN users ON orders.user_id = users.id
        WHERE orders.id = ?
    `;

    db.query(sql, [id], callback);
};

// Get order items
const getOrderItems = (orderId, callback) => {
    const sql = `
        SELECT *
        FROM order_items
        WHERE order_id = ?
    `;

    db.query(sql, [orderId], callback);
};

// Get product for order
const getProductForOrder = (productId, callback) => {
    const sql = `
        SELECT id, name, base_price, is_available
        FROM products
        WHERE id = ?
    `;

    db.query(sql, [productId], callback);
};

// Create order and its items
const createOrder = (order, items, callback) => {
    db.beginTransaction((err) => {
        if (err) {
            return callback(err);
        }

        const orderSql = `
            INSERT INTO orders
            (order_number, user_id, total_amount, pickup_date, pickup_time, notes)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(orderSql, [
            order.order_number,
            order.user_id,
            order.total_amount,
            order.pickup_date,
            order.pickup_time,
            order.notes
        ], (err, result) => {
            if (err) {
                return db.rollback(() => callback(err));
            }

            const orderId = result.insertId;

            const itemSql = `
                INSERT INTO order_items
                (order_id, product_id, product_name, quantity,
                size, flavor, design_details, extras, unit_price, subtotal)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            let index = 0;

            const insertNextItem = () => {
                if (index >= items.length) {
                    return db.commit((err) => {
                        if (err) {
                            return db.rollback(() => callback(err));
                        }

                        callback(null, {
                            orderId,
                            orderNumber: order.order_number
                        });
                    });
                }

                const item = items[index];

                db.query(itemSql, [
                    orderId,
                    item.product_id,
                    item.product_name,
                    item.quantity,
                    item.size,
                    item.flavor,
                    item.design_details,
                    item.extras,
                    item.unit_price,
                    item.subtotal
                ], (err) => {
                    if (err) {
                        return db.rollback(() => callback(err));
                    }

                    index++;
                    insertNextItem();
                });
            };

            insertNextItem();
        });
    });
};

// Update order status
const updateOrderStatus = (id, status, callback) => {
    const sql = `
        UPDATE orders
        SET status = ?
        WHERE id = ?
    `;

    db.query(sql, [status, id], callback);
};

module.exports = {
    getAllOrders,
    getOrderById,
    getOrderItems,
    getProductForOrder,
    createOrder,
    updateOrderStatus
};