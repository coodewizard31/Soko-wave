import { useState } from "react";
import { Play, ShieldCheck, Truck, X } from "lucide-react";

const VIDEO_SRC = "/tutorial.mp4";

function TutorialVideo() {
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="tutorial">
      <div className="tutorial-text">
        <div className="commerce-trust-row">
          <span className="trust-chip">
            <Truck size={13} />
            <span>Same-Day Local Dispatch</span>
          </span>
          <span className="trust-chip">
            <ShieldCheck size={13} />
            <span>Verified Merchants &amp; M-Pesa Protected</span>
          </span>
        </div>
        <h1>Everything your city needs, delivered in hours.</h1>
        <p>
          Shop fresh produce, electronics, home essentials, and vetted local services — free delivery on orders over KSh 3,000.
        </p>
      </div>

      <div className="tutorial-video">
        {playing ? (
          <div className="video-frame">
            {videoFailed ? (
              <div className="video-fallback">
                <strong>SokoMart Express</strong>
                <p>Select an aisle · Add to bag · Pay seamlessly via M-Pesa or Card.</p>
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
              aria-label="Close video"
            >
              <X size={15} />
            </button>
          </div>
        ) : (
          <div className="tutorial-actions">
            <button
              type="button"
              className="play-btn"
              onClick={() => setPlaying(true)}
            >
              <Play size={14} fill="currentColor" />
              <span>How it works</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default TutorialVideo;
