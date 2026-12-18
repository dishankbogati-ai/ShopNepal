
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (username !== process.env.ADMIN_USERNAME) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );
        console.log("Password Match:", validPassword);
console.log("Login username:", username);
console.log("Env username:", process.env.ADMIN_USERNAME);
console.log("Hash loaded:", !!process.env.ADMIN_PASSWORD_HASH);
console.log("Password received:", !!password);
        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign(
            { role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        console.log("Login Error:", error.message);

        res.status(500).json({
            message: "Login failed"
        });
    }
});

module.exports = router;
