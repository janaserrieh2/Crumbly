const authModel = require("../models/authModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Signup
const signup = (req, res) => {
    const { full_name, email, password, phone } = req.body;

    if (!full_name || !full_name.trim()) {
        return res.status(400).json({ message: "Full name is required" });
    }

    if (!email || !email.trim()) {
        return res.status(400).json({ message: "Email is required" });
    }

    if (!password || password.length < 6) {
        return res.status(400).json({
            message: "Password must be at least 6 characters"
        });
    }

    authModel.findUserByEmail(email.trim(), async (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error checking email" });
        }

        if (results.length > 0) {
            return res.status(409).json({ message: "Email already exists" });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            const user = {
                full_name: full_name.trim(),
                email: email.trim(),
                password: hashedPassword,
                phone: phone || null
            };

            authModel.createUser(user, (err, result) => {
                if (err) {
                    return res.status(500).json({ message: "Error creating account" });
                }

                res.status(201).json({
                    message: "Account created successfully",
                    userId: result.insertId
                });
            });
        } catch (error) {
            res.status(500).json({ message: "Server error during signup" });
        }
    });
};

// Login
const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    authModel.findUserByEmail(email.trim(), async (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Error finding user" });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        try {
            const user = results[0];
            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                { id: user.id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.status(200).json({
                message: "Login successful",
                token,
                user: {
                    id: user.id,
                    full_name: user.full_name,
                    email: user.email,
                    role: user.role
                }
            });
        } catch (error) {
            res.status(500).json({ message: "Server error during login" });
        }
    });
};

module.exports = {
    signup,
    login
};
