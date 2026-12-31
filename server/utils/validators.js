
const MAX_TEXT_LENGTH = Number(process.env.MAX_TEXT_LENGTH) || 500;

export const validateTTSRequest = (body) => {
  if (!body || typeof body !== "object") {
    return {
      valid: false,
      message: "Invalid request body.",
    };
  }

  const { text, language, voice } = body;

  if (typeof text !== "string" || !text.trim()) {
    return {
      valid: false,
      message: "Please enter some text.",
    };
  }

  if (text.length > MAX_TEXT_LENGTH) {
    return {
      valid: false,
      message: `Text cannot exceed ${MAX_TEXT_LENGTH} characters.`,
    };
  }

  if (typeof language !== "string" || !language.trim()) {
    return {
      valid: false,
      message: "Please select a language.",
    };
  }

  if (typeof voice !== "string" || !voice.trim()) {
    return {
      valid: false,
      message: "Please select a voice.",
    };
  }

  return {
    valid: true,
    data: {
      text: text.trim(),
      language: language.trim(),
      voice: voice.trim(),
    },
  };
};
