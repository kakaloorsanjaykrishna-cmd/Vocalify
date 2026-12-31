
import { getAvailableVoices } from "../services/ttsService.js";

export const getAllVoices = async (req, res, next) => {
  try {
    const voices = await getAvailableVoices();

    return res.status(200).json({
      success: true,
      message: "Available voices retrieved successfully.",
      totalVoices: voices.length,
      voices,
    });
  } catch (error) {
    next(error);
  }
};

export const getLanguages = async (req, res, next) => {
  try {
    const voices = await getAvailableVoices();

    const languageMap = new Map();

    voices.forEach((voice) => {
      if (!languageMap.has(voice.language)) {
        languageMap.set(voice.language, {
          code: voice.language,
          name: voice.language,
        });
      }
    });

    const languages = Array.from(languageMap.values());

    return res.status(200).json({
      success: true,
      message: "Available languages retrieved successfully.",
      totalLanguages: languages.length,
      languages,
    });
  } catch (error) {
    next(error);
  }
};

export const getVoicesByLanguageCode = async (
  req,
  res,
  next
) => {
  try {
    const { language } = req.params;

    const voices = await getAvailableVoices();

    const filteredVoices = voices.filter(
      (voice) => voice.language === language
    );

    if (filteredVoices.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No voices available for this language.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Voices retrieved successfully.",
      language,
      total: filteredVoices.length,
      voices: filteredVoices,
    });
  } catch (error) {
    next(error);
  }
};
