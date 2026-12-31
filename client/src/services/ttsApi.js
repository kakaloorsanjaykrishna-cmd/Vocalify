
const API_BASE_URL =
  "https://vocalify-backend-m1jm.onrender.com/api";

// Fetch available languages
export const fetchLanguages = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/voices/languages`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to fetch languages."
      );
    }

    return data.languages;
  } catch (error) {
    throw new Error("Language API failed.", {
      cause: error,
    });
  }
};

// Fetch voices for the selected language
export const fetchVoices = async (language) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/voices/${encodeURIComponent(language)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to fetch voices."
      );
    }

    return data.voices;
  } catch (error) {
    throw new Error("Voice API failed.", {
      cause: error,
    });
  }
};

// Generate speech and receive an MP3 Blob
export const generateSpeech = async ({
  text,
  language,
  voice,
}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/tts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        language,
        voice,
      }),
    });

    if (!response.ok) {
      let message = "Speech generation failed.";

      try {
        const errorData = await response.json();
        message = errorData.message || message;
      } catch {
        // Use the default error message.
      }

      throw new Error(message);
    }

    const audioBlob = await response.blob();

    if (!audioBlob.size) {
      throw new Error("Generated audio is empty.");
    }

    return audioBlob;
  } catch (error) {
    throw new Error("Unable to generate speech.", {
      cause: error,
    });
  }
};
