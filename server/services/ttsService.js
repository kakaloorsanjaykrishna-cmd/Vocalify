
import { EdgeTTS } from "@andresaya/edge-tts";

const MAX_TEXT_LENGTH =
  Number(process.env.MAX_TEXT_LENGTH) || 500;

/**
 * Retrieve actual voices from the Edge TTS service.
 */
export const getAvailableVoices = async () => {
  try {
    const tts = new EdgeTTS();

    const voices = await tts.getVoices();

    return voices.map((voice) => ({
      id: voice.ShortName,
      name: voice.FriendlyName,
      language: voice.Locale,
      gender: voice.Gender,
      providerVoiceName: voice.ShortName,
    }));
  } catch (error) {
    console.error("Voice Retrieval Error:", error.message);

    const serviceError = new Error(
      "Unable to retrieve available voices."
    );

    serviceError.statusCode = 503;
    throw serviceError;
  }
};

/**
 * Generate actual MP3 audio.
 */
export const generateSpeech = async ({
  text,
  language,
  voice,
}) => {
  try {
    if (!text || !text.trim()) {
      const error = new Error("Text cannot be empty.");
      error.statusCode = 400;
      throw error;
    }

    if (text.length > MAX_TEXT_LENGTH) {
      const error = new Error(
        `Text cannot exceed ${MAX_TEXT_LENGTH} characters.`
      );

      error.statusCode = 400;
      throw error;
    }

    const tts = new EdgeTTS();

    // Retrieve real provider voices
    const voices = await tts.getVoices();

    // Verify selected voice
    const selectedVoice = voices.find(
      (item) =>
        item.ShortName === voice &&
        item.Locale === language
    );

    if (!selectedVoice) {
      const error = new Error(
        "Invalid voice selected for this language."
      );

      error.statusCode = 400;
      throw error;
    }

    // Generate independent audio result
    const result = await tts.generate(
      text,
      selectedVoice.ShortName,
      {
        outputFormat:
          "audio-24khz-96kbitrate-mono-mp3",
        rate: "0%",
        pitch: "0Hz",
        volume: "100%",
      }
    );

    if (!result.audio || result.audio.length === 0) {
      throw new Error("The TTS service returned empty audio.");
    }

    return {
      audioBuffer: Buffer.from(result.audio),
      format: "mp3",
      mimeType: "audio/mpeg",
      filename: `vocalify-${Date.now()}.mp3`,
    };

  } catch (error) {
    console.error("TTS Service Error:", error.message);

    if (error.statusCode) {
      throw error;
    }

    const serviceError = new Error(
      "Speech generation failed. Please try again."
    );

    serviceError.statusCode = 503;
    throw serviceError;
  }
};
