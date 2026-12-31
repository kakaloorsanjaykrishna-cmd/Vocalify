
function GenerateButton({
  text,
  voice,
  onGenerate,
  isSpeaking,
}) {
  const isDisabled =
    !text.trim() || !voice || isSpeaking;

  return (
    <button
      type="button"
      className="generate-button"
      onClick={onGenerate}
      disabled={isDisabled}
    >
      {isSpeaking
        ? "Speech is playing..."
        : "▶ Generate Speech"}
    </button>
  );
}

export default GenerateButton;

