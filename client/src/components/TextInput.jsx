
function TextInput({ text, onTextChange, onClear }) {
  const MAX_LENGTH = 500;

  const characterCount = text.length;
  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  return (
    <div className="text-input-container">

      <div className="text-input-header">
        <label htmlFor="speech-text">
          Enter your text
        </label>

        <button
          type="button"
          className="clear-button"
          onClick={onClear}
          disabled={!text}
        >
          Clear text
        </button>
      </div>

      <textarea
        id="speech-text"
        className="text-area"
        placeholder="Type or paste your text here..."
        value={text}
        onChange={(event) =>
          onTextChange(event.target.value)
        }
        maxLength={MAX_LENGTH}
      />

      <div className="text-counter">
        <div className="text-counter-left">
          <span>{characterCount} characters</span>
          <span>{wordCount} words</span>
        </div>

        <span>{MAX_LENGTH - characterCount} remaining</span>
      </div>

    </div>
  );
}

export default TextInput;
