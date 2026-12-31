
import { validateTTSRequest } from "../utils/validators.js";
import { generateSpeech } from "../services/ttsService.js";

export const generateTTS = async (req, res, next) => {
  try {
    if (!req.is("application/json")) {
      return res.status(415).json({
        success: false,
        message: "Content-Type must be application/json.",
      });
    }

    const validation = validateTTSRequest(req.body);

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
      });
    }

    const { text, language, voice } = validation.data;

    const audioResult = await generateSpeech({
      text,
      language,
      voice,
    });

    res.setHeader("Content-Type", audioResult.mimeType);
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${audioResult.filename}"`
    );
    res.setHeader("Content-Length", audioResult.audioBuffer.length);

    return res.status(200).send(audioResult.audioBuffer);
  } catch (error) {
    next(error);
  }
};
