
import express from "express";
import { generateTTS } from "../controllers/ttsController.js";

const router = express.Router();

/**
 * @route   POST /api/tts
 * @desc    Convert text into speech
 * @access  Public
 */
router.post("/", generateTTS);

export default router;
