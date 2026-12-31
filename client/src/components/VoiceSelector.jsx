
import { useEffect, useState } from "react";
import { fetchVoices } from "../services/ttsApi";

function VoiceSelector({ language, voice, onVoiceChange }) {
  const [voices, setVoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadVoices = async () => {
      setLoading(true);
      setVoices([]);
      setError("");

      try {
        const data = await fetchVoices(language);

        if (!active) return;

        setVoices(data);
        onVoiceChange(data.length > 0 ? data[0].id : "");
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load voices.");
          onVoiceChange("");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (language) loadVoices();

    return () => {
      active = false;
    };
  }, [language, onVoiceChange]);

  return (
    <div className="selector-group">
      <label htmlFor="voice-select">Choose a voice</label>

      <select
        id="voice-select"
        value={voice}
        onChange={(event) => onVoiceChange(event.target.value)}
        disabled={loading || voices.length === 0}
      >
        {loading && (
          <option value="">Loading voices...</option>
        )}

        {!loading && voices.length === 0 && (
          <option value="">No voices available</option>
        )}

        {!loading &&
          voices.map((item) => {
            const shortName = item.name.split(" - ")[0];

            return (
              <option key={item.id} value={item.id}>
                {shortName} · {item.gender}
              </option>
            );
          })}
      </select>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default VoiceSelector;
