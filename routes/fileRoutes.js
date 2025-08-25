import express from "express";
import multer from "multer";
import { uploadFile } from "../controllers/fileController.js";
import { protect } from "../middleware/authMiddleware.js"; // <-- must import protect

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Authenticated route
router.post("/upload", protect, upload.single("file"), uploadFile);

export default router;
