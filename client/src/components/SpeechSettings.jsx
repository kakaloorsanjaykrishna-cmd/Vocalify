
function SpeechSettings({
  rate,
  pitch,
  volume,
  onRateChange,
  onPitchChange,
  onVolumeChange,
}) {
  return (
    <section className="speech-settings">
      <h3>Speech Customization</h3>

      <div className="speech-setting">
        <label>
          Speech Rate
          <span>{rate.toFixed(1)}x</span>
        </label>

        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={rate}
          onChange={(event) =>
            onRateChange(Number(event.target.value))
          }
        />
      </div>

      <div className="speech-setting">
        <label>
          Pitch
          <span>{pitch.toFixed(1)}</span>
        </label>

        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={pitch}
          onChange={(event) =>
            onPitchChange(Number(event.target.value))
          }
        />
      </div>

      <div className="speech-setting">
        <label>
          Volume
          <span>{Math.round(volume * 100)}%</span>
        </label>

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(event) =>
            onVolumeChange(Number(event.target.value))
          }
        />
      </div>
    </section>
  );
}

export default SpeechSettings;
