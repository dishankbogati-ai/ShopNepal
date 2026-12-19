const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Order = require("./models/order");
const adminRoutes = require("./routes/admin");
const verifyAdmin = require("./middleware/auth");
const path = require("path");
require("dotenv").config();
console.log("MONGO_URI Loaded:", !!process.env.MONGO_URI);
const app = express();console.log("URI START:", process.env.MONGO_URI?.slice(0, 20));
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.post("/api/orders", async (req, res) => {
    try {
        const newOrder = new Order(req.body);

        await newOrder.save();

        res.status(201).json({
            message: "Order saved successfully!"
        });

    } catch (error) {
        console.log("Order Error:", error.message);

        res.status(500).json({
            message: "Order could not be saved."
        });
    }
});
// Admin can view all customer orders
app.get("/api/orders", verifyAdmin, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });

        res.json(orders);

    } catch (error) {
        console.log("Fetch Orders Error:", error.message);

        res.status(500).json({
            message: "Could not fetch orders."
        });
    }
});
app.get("/admin.html", (req, res) => {
    res.sendFile(path.join(__dirname, "admin.html"));
});

app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "dashboard.html"));
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});