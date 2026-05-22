import jwt from "jsonwebtoken";
import User from "../models/user.js";

const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    // Missing token
    if (!token) {
      return res.status(401).json({
        message: "Unauthorized access",
      });
    }

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find user
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    next();

  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

export { protect };