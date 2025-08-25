import express from "express";
import { protect, isAdmin } from "../middleware/authMiddleware.js";
import { getAllUsers, deleteUser, getAllFiles } from "../controllers/adminController.js";

const router = express.Router();

// Get all users
router.get("/users", protect, isAdmin, getAllUsers);

// Delete a user
router.delete("/users/:id", protect, isAdmin, deleteUser);

// Get all uploaded files
router.get("/files", protect, isAdmin, getAllFiles);

export default router;
