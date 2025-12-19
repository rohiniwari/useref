
import { useRef, useState } from "react";

const videos = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://www.w3schools.com/html/movie.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
];

export default function App() {
  const videoRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const play = () => videoRef.current.play();
  const pause = () => videoRef.current.pause();
  const forward = () => (videoRef.current.currentTime += 5);
  const rewind = () => (videoRef.current.currentTime -= 5);

  const next = () => setCurrent((c) => (c + 1) % videos.length);
  const prev = () => setCurrent((c) => (c - 1 + videos.length) % videos.length);

  return (
    <div className="container">
      <h1>Multi Video Player</h1>

      <video ref={videoRef} src={videos[current]} className="video" />

      <div className="controls">
        <button onClick={play}>▶ Play</button>
        <button onClick={pause}>⏸ Pause</button>
        <button onClick={rewind}>⏪ Rewind</button>
        <button onClick={forward}>⏩ Forward</button>
      </div>

      <div className="controls secondary">
        <button onClick={prev}>⏮ Previous</button>
        <button onClick={next}>⏭ Next</button>
      </div>
    </div>
  );
}
