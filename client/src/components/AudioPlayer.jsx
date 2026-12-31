
import { useRef } from "react";

function AudioPlayer({
  audioUrl,
  onDownload,
  playbackRate,
  onPlaybackRateChange,
}) {
  const audioRef = useRef(null);

  const handleSpeedChange = (event) => {
    const speed = Number(event.target.value);

    onPlaybackRateChange(speed);

    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  };

  return (
    <section className="audio-section">
      <div className="audio-header">
        <h2>Generated Audio</h2>

        <span className="audio-status">
          Audio ready
        </span>
      </div>

      <audio
        ref={audioRef}
        className="audio-player"
        controls
        preload="metadata"
        src={audioUrl}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            audioRef.current.playbackRate = playbackRate;
          }
        }}
      >
        Your browser does not support audio playback.
      </audio>

      <div className="audio-actions">
        <div className="speed-control">
          <label htmlFor="playback-speed">
            Playback speed
          </label>

          <select
            id="playback-speed"
            value={playbackRate}
            onChange={handleSpeedChange}
          >
            <option value="0.75">0.75x</option>
            <option value="1">1x Normal</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>
        </div>

        <button
          type="button"
          className="download-button"
          onClick={onDownload}
        >
          ↓ Download MP3
        </button>
      </div>
    </section>
  );
}

export default AudioPlayer;
