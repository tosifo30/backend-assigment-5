import { Router } from "express";
import { getProfile, loginUser, registerUser } from "../controler/auth.js";
import { protect } from "../middleware/authmiddleware.js";


const router = Router();


// Register
router.post("/register", registerUser);


// Login
router.post("/login", loginUser);


// Protected Profile
router.get("/profile", protect, getProfile);



export default router;