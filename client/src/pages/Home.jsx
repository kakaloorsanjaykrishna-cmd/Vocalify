
import { useCallback, useEffect, useState } from "react";

import TextInput from "../components/TextInput";
import LanguageSelector from "../components/LanguageSelector";
import VoiceSelector from "../components/VoiceSelector";
import GenerateButton from "../components/GenerateButton";
import AudioPlayer from "../components/AudioPlayer";

import { generateSpeech } from "../services/ttsApi";

function Home() {
  // Application states
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en-US");
  const [voice, setVoice] = useState("");

  const [audioUrl, setAudioUrl] = useState("");
  const [playbackRate, setPlaybackRate] = useState(1);

  const [isGenerating, setIsGenerating] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle language changes
  const handleLanguageChange = useCallback((newLanguage) => {
    setLanguage(newLanguage);
    setVoice("");
    setAudioUrl("");
    setError("");
    setSuccess("");
    setPlaybackRate(1);
  }, []);

  // Clean up previous audio URL
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  // Handle text changes
  const handleTextChange = (value) => {
    setText(value);
    setError("");
    setSuccess("");
  };

  // Clear text and generated audio
  const handleClear = () => {
    setText("");
    setAudioUrl("");
    setError("");
    setSuccess("");
    setPlaybackRate(1);
  };

  // Generate speech
  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("Please enter some text.");
      return;
    }

    if (!language || !voice) {
      setError("Please select a language and voice.");
      return;
    }

    try {
      setIsGenerating(true);
      setError("");
      setSuccess("");

      const audioBlob = await generateSpeech({
        text: text.trim(),
        language,
        voice,
      });

      if (!(audioBlob instanceof Blob) || audioBlob.size === 0) {
        throw new Error(
          "The server returned an empty audio file."
        );
      }

      if (
        audioBlob.type &&
        !audioBlob.type.startsWith("audio/")
      ) {
        throw new Error(
          "The server did not return valid audio."
        );
      }

      const newAudioUrl = URL.createObjectURL(audioBlob);

      setAudioUrl(newAudioUrl);
      setPlaybackRate(1);

      setSuccess("Speech generated successfully!");

    } catch (err) {
      setError(
        err.message ||
        "Unable to generate speech. Please try again."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // Download generated MP3
  const handleDownload = () => {
    if (!audioUrl) {
      setError("Generate speech before downloading.");
      return;
    }

    const link = document.createElement("a");

    link.href = audioUrl;
    link.download = "vocalify-speech.mp3";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="home-container">

      {/* Main Application Card */}
      <section className="tts-card">

        {/* Application Header */}
        <header className="home-header">
          <h1>Vocalify</h1>

          <p>
            Transform your text into natural speech.
          </p>
        </header>

        {/* Text Input */}
        <TextInput
          text={text}
          onTextChange={handleTextChange}
          onClear={handleClear}
        />

        {/* Language and Voice Selection */}
        <div className="voice-settings">

          <LanguageSelector
            language={language}
            onLanguageChange={handleLanguageChange}
          />

          <VoiceSelector
            key={language}
            language={language}
            voice={voice}
            onVoiceChange={setVoice}
          />

        </div>

        {/* Generate Speech Button */}
        <GenerateButton
          text={text}
          voice={voice}
          onGenerate={handleGenerate}
          isSpeaking={isGenerating}
        />

        {/* Animated Waveform During Generation */}
        {isGenerating && (
          <div
            className="generating-wave"
            role="status"
            aria-live="polite"
          >
            <div
              className="wave-bars"
              aria-hidden="true"
            >
              {Array.from({ length: 24 }, (_, index) => (
                <span
                  key={index}
                  style={{
                    "--bar-index": index,
                  }}
                />
              ))}
            </div>

            <p>Creating your speech...</p>

            <small>
              Please wait while Vocalify generates your audio.
            </small>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <p
            className="error-message"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Success Message */}
        {success && (
          <p
            className="success-message"
            role="status"
          >
            {success}
          </p>
        )}

        {/* Generated Audio Player */}
        {audioUrl && (
          <AudioPlayer
            audioUrl={audioUrl}
            onDownload={handleDownload}
            playbackRate={playbackRate}
            onPlaybackRateChange={setPlaybackRate}
          />
        )}

      </section>

      {/* Application Footer */}
      <footer className="app-footer">

        <p>
          Powered by <span>Vocalify</span>
        </p>

        <p>
          Transform words into voice.
        </p>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Vocalify.
          All rights reserved.
        </p>

      </footer>

    </main>
  );
}

export default Home;
