
import { useEffect, useState } from "react";
import { fetchLanguages } from "../services/ttsApi";

const LANGUAGE_NAMES = {
  "bn-IN": "Bengali",
  "gu-IN": "Gujarati",
  "hi-IN": "Hindi",
  "kn-IN": "Kannada",
  "ml-IN": "Malayalam",
  "mr-IN": "Marathi",
  "ta-IN": "Tamil",
  "te-IN": "Telugu",
  "ur-IN": "Urdu",

  "en-IN": "English (India)",
  "en-US": "English (United States)",
  "en-GB": "English (United Kingdom)",
  "en-AU": "English (Australia)",
  "en-CA": "English (Canada)",
  "en-IE": "English (Ireland)",
  "en-NZ": "English (New Zealand)",
  "en-ZA": "English (South Africa)",
  "en-SG": "English (Singapore)",
  "en-HK": "English (Hong Kong)",
  "en-KE": "English (Kenya)",
  "en-NG": "English (Nigeria)",
  "en-PH": "English (Philippines)",
  "en-TZ": "English (Tanzania)",
};

function LanguageSelector({ language, onLanguageChange }) {
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadLanguages = async () => {
      try {
        const data = await fetchLanguages();

        if (active) {
          setLanguages(data);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    loadLanguages();

    return () => {
      active = false;
    };
  }, []);

  const indianLanguages = languages
    .filter(
      (item) =>
        item.code.endsWith("-IN") &&
        !item.code.startsWith("en-")
    )
    .sort((a, b) =>
      (LANGUAGE_NAMES[a.code] || a.name).localeCompare(
        LANGUAGE_NAMES[b.code] || b.name
      )
    );

  const englishLanguages = languages
    .filter((item) => item.code.startsWith("en-"))
    .sort((a, b) => a.code.localeCompare(b.code));

  const otherLanguages = languages
    .filter(
      (item) =>
        !item.code.startsWith("en-") &&
        !item.code.endsWith("-IN")
    )
    .sort((a, b) => a.code.localeCompare(b.code));

  return (
    <div className="selector-group">
      <label htmlFor="language-select">Language</label>

      <select
        id="language-select"
        value={language}
        disabled={loading}
        onChange={(event) =>
          onLanguageChange(event.target.value)
        }
      >
        {loading && (
          <option value="">Loading languages...</option>
        )}

        {!loading && (
          <>
            <optgroup label="Indian Languages">
              {indianLanguages.map((item) => (
                <option key={item.code} value={item.code}>
                  {LANGUAGE_NAMES[item.code] || item.name}
                  {" ("}{item.code}{")"}
                </option>
              ))}
            </optgroup>

            <optgroup label="English Languages">
              {englishLanguages.map((item) => (
                <option key={item.code} value={item.code}>
                  {LANGUAGE_NAMES[item.code] || item.name}
                  {" ("}{item.code}{")"}
                </option>
              ))}
            </optgroup>

            <optgroup label="Other Languages">
              {otherLanguages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name} ({item.code})
                </option>
              ))}
            </optgroup>
          </>
        )}
      </select>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default LanguageSelector;
