
import express from "express";

import {
  getAllVoices,
  getLanguages,
  getVoicesByLanguageCode,
} from "../controllers/voiceController.js";

const router = express.Router();

router.get("/", getAllVoices);

router.get("/languages", getLanguages);

router.get("/:language", getVoicesByLanguageCode);

export default router;
