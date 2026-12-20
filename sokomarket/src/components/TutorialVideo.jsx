import { useState } from "react";

const VIDEO_SRC = "/tutorial.mp4";

function TutorialVideo() {
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <div className="tutorial-minimized">
        <span>New to SokoMart?</span>
        <button
          type="button"
          className="link-btn"
          onClick={() => setDismissed(false)}
        >
          Show quick guide
        </button>
      </div>
    );
  }

  return (
    <section className="tutorial">
      <div className="tutorial-text">
        <span className="tutorial-pill">Quick Guide</span>
        <h3>How SokoMart works</h3>
        <p>
          Spin the category wheel on the left, search across local aisles, and
          check out in seconds with M-Pesa, card, or cash on delivery.
        </p>
      </div>

      <div className="tutorial-video">
        {playing ? (
          <div className="video-frame">
            {videoFailed ? (
              <div className="video-fallback">
                <strong>3-Step Market Guide</strong>
                <p>1. Spin the wheel · 2. Tap + Add · 3. Checkout with M-Pesa</p>
              </div>
            ) : (
              <video
                src={VIDEO_SRC}
                controls
                autoPlay
                onError={() => setVideoFailed(true)}
              />
            )}
            <button
              type="button"
              className="dismiss-btn"
              onClick={() => {
                setPlaying(false);
                setVideoFailed(false);
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <div className="tutorial-actions">
            <button
              type="button"
              className="play-btn"
              onClick={() => setPlaying(true)}
            >
              ▶ Watch tutorial
            </button>
            <button
              type="button"
              className="dismiss-btn"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss tutorial banner"
            >
              Hide
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default TutorialVideo;
