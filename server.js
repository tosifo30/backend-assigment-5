import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/authRoutes.js";

dotenv.config();

connectDB();

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/auth", userRoutes);


// Home Route
app.get("/", (req, res) => {
  res.send("Authentication API Running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});