
export const supportedLanguages = [
  {
    code: "en-US",
    name: "English (United States)",
    nativeName: "English",
  },
  {
    code: "en-GB",
    name: "English (United Kingdom)",
    nativeName: "English",
  },
  {
    code: "hi-IN",
    name: "Hindi (India)",
    nativeName: "हिन्दी",
  },
  {
    code: "gu-IN",
    name: "Gujarati (India)",
    nativeName: "ગુજરાતી",
  },
  {
    code: "mr-IN",
    name: "Marathi (India)",
    nativeName: "मराठी",
  },
  {
    code: "es-ES",
    name: "Spanish (Spain)",
    nativeName: "Español",
  },
  {
    code: "fr-FR",
    name: "French (France)",
    nativeName: "Français",
  },
  {
    code: "de-DE",
    name: "German (Germany)",
    nativeName: "Deutsch",
  },
];

// Google Cloud TTS voice configurations
export const availableVoices = [
  {
    id: "en-US-female",
    name: "English US Female",
    language: "en-US",
    gender: "Female",
    providerVoiceName: "en-US-Standard-C",
  },
  {
    id: "en-US-male",
    name: "English US Male",
    language: "en-US",
    gender: "Male",
    providerVoiceName: "en-US-Standard-B",
  },
  {
    id: "en-GB-female",
    name: "English UK Female",
    language: "en-GB",
    gender: "Female",
    providerVoiceName: "en-GB-Standard-A",
  },
  {
    id: "en-GB-male",
    name: "English UK Male",
    language: "en-GB",
    gender: "Male",
    providerVoiceName: "en-GB-Standard-B",
  },
  {
    id: "hi-IN-female",
    name: "Hindi Female",
    language: "hi-IN",
    gender: "Female",
    providerVoiceName: "hi-IN-Standard-A",
  },
  {
    id: "hi-IN-male",
    name: "Hindi Male",
    language: "hi-IN",
    gender: "Male",
    providerVoiceName: "hi-IN-Standard-B",
  },
  {
    id: "gu-IN-female",
    name: "Gujarati Female",
    language: "gu-IN",
    gender: "Female",
    providerVoiceName: "gu-IN-Standard-A",
  },
  {
    id: "mr-IN-female",
    name: "Marathi Female",
    language: "mr-IN",
    gender: "Female",
    providerVoiceName: "mr-IN-Standard-A",
  },
  {
    id: "es-ES-female",
    name: "Spanish Female",
    language: "es-ES",
    gender: "Female",
    providerVoiceName: "es-ES-Standard-A",
  },
  {
    id: "fr-FR-female",
    name: "French Female",
    language: "fr-FR",
    gender: "Female",
    providerVoiceName: "fr-FR-Standard-A",
  },
  {
    id: "de-DE-female",
    name: "German Female",
    language: "de-DE",
    gender: "Female",
    providerVoiceName: "de-DE-Standard-A",
  },
];

// Get voices by language
export const getVoicesByLanguage = (language) => {
  return availableVoices.filter(
    (voice) => voice.language === language
  );
};

// Get voice by ID
export const getVoiceById = (voiceId) => {
  return availableVoices.find(
    (voice) => voice.id === voiceId
  );
};

// Check supported language
export const isSupportedLanguage = (language) => {
  return supportedLanguages.some(
    (item) => item.code === language
  );
};

// Check supported voice and language combination
export const isSupportedVoice = (voiceId, language) => {
  return availableVoices.some(
    (voice) =>
      voice.id === voiceId &&
      voice.language === language
  );
};
