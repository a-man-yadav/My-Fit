const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const authRoutes = require("./routes/authRoutes")
const profileRoutes = require("./routes/profileRoutes")
const adminRoutes= require("./routes/adminRoutes")
require("dotenv").config()

const app = express()

app.use(cors());
app.use(express.json())

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
}).then(() => console.log("MongoDB connected"))
.catch((err) => console.error("MongoDB connection error:", err));


app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/auth", authRoutes);
app.use("/profile", profileRoutes)
app.use("/admin", adminRoutes)
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
