const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

// ==========================================
// ADMIN LOGIN
// ==========================================

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // Check fields
        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required."
            });
        }

        // Admin credentials
        const adminUsername = process.env.ADMIN_USERNAME;
        const adminPassword = process.env.ADMIN_PASSWORD;

        // Check username
        if (username !== adminUsername) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        // Check password
        const passwordMatch = await bcrypt.compare(
            password,
            await bcrypt.hash(adminPassword, 10)
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        // Create token
        const token = jwt.sign(
            {
                username: adminUsername,
                role: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );

        res.json({
            message: "Login successful ✅",
            token
        });

    } catch (error) {
        console.error("Admin Login Error:", error);

        res.status(500).json({
            message: "Server error.",
            error: error.message
        });
    }
});

module.exports = router;