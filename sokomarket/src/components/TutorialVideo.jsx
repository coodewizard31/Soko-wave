import { useState } from "react";

// The video file is in the "public" folder
const VIDEO_SRC = "/tutorial.mp4";

function TutorialVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="tutorial">
      <div className="tutorial-text">
        <h3>How SokoMart works</h3>
        <p>
          SokoMart is a platform where you can get the things you want. Watch this
          short tutorial to see how to find items, add them to your bag and check out.
        </p>
      </div>

      <div className="tutorial-video">
        {playing ? (
          <video src={VIDEO_SRC} controls autoPlay />
        ) : (
          <button className="play-btn" onClick={() => setPlaying(true)}>
            ▶ Watch tutorial
          </button>
        )}
      </div>
    </div>
  );
}

export default TutorialVideo;