import express from "express";
import { registerUser, loginUser, updateUser, forgotPassword } from "../controllers/authController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// -------------------
// Auth Routes
// -------------------

// Register new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Forgot password (change password using email)
router.post("/forgot-password", forgotPassword);

// Update current user (protected route)
router.put("/update", protect, updateUser);

// Example admin-only route (if you have one, e.g., get all users)
// router.get("/admin/users", protect, isAdmin, getAllUsers);

export default router;
