import express from "express";
import { askGemini } from "../controller/aiController.js";
const router = express.Router();
import aiRatelimiter from "../middleware/aiRateLimiter.js";

// Route to handle AI question
router.post("/ask",aiRatelimiter, askGemini);

export default router; 