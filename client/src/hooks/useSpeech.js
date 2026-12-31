
import { useState, useEffect, useRef } from "react";

function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [error, setError] = useState("");

  const utteranceRef = useRef(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = ({
    text,
    language,
    voice,
    rate = 1,
    pitch = 1,
    volume = 1,
  }) => {
    if (!("speechSynthesis" in window)) {
      setError("Your browser does not support speech synthesis.");
      return;
    }

    if (!text.trim()) {
      setError("Please enter some text.");
      return;
    }

    if (!voice) {
      setError("Please select a voice.");
      return;
    }

    window.speechSynthesis.cancel();

    setError("");
    setIsPaused(false);
    setIsSpeaking(false);

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = language;

    const availableVoices =
      window.speechSynthesis.getVoices();

    const selectedVoice = availableVoices.find(
      (item) => item.voiceURI === voice
    );

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      utteranceRef.current = null;
    };

    utterance.onerror = (event) => {
      setIsSpeaking(false);
      setIsPaused(false);

      if (event.error !== "canceled") {
        setError("Speech playback failed. Please try again.");
      }

      utteranceRef.current = null;
    };

    utteranceRef.current = utterance;

    window.speechSynthesis.speak(utterance);
  };

  const pause = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const resume = () => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setIsSpeaking(false);
    setIsPaused(false);
  };

  return {
    speak,
    pause,
    resume,
    stop,
    isSpeaking,
    isPaused,
    error,
  };
}

export default useSpeech;
