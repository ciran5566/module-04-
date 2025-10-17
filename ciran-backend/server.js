
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./app/routes/authRoutes.js";
import customerRoutes from "./app/routes/customerRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);

// Test route
app.get("/", (req, res) => res.send({ message: "ciran Backend is running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`xx.. ciran..cjo  Server running on port ${PORT}`));
