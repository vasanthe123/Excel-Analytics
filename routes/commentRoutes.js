import express from "express";
import { protect } from "../middleware/auth.js";
import { addComment, getComments } from "../controllers/commentController.js";

const router = express.Router();

router.route("/:slug")
  .get(getComments)
  .post(protect, addComment);

export default router;
