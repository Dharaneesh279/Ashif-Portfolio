import "./recent.css";
import LazyVideo from "../LazyVideo/LazyVideo";
import { getVideoUrl } from "../../utils/video";

const RecentWorks = () => {
  return (
    <div className="recent-works">
      <h2 className="k25Title">2026 — A Year in Frames</h2>
      <p className="k25Des">Edited, framed, and visualized by Ashif.</p>

      {/* HERO VIDEO (normal video, not lazy) */}
      <video
    className="hero-video"
    src={getVideoUrl("/video/2026-Wrapped-Video.mp4")}
    poster="/img/2026-Wrapped-TN.png"
    loop
    autoPlay
    muted
    playsInline
    preload="auto"
/>

      {/* ROW 1 */}
      <div className="Recentvideo-container1">
        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main8.mp4"poster="/img/Main8-TN-New.jpeg"/>
          <h1 className="videoName">Monisha Blessy</h1>
          <p className="videoDes">
            Visuals meet the interlude
          </p>
        </div>

        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main9.mp4" poster="/img/Main9-TN-New.jpeg"/>
          <h1 className="videoName">Gabrella Charlton</h1>
          <p className="videoDes">Soft touch with background score.</p>
        </div>

        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main20.mp4" poster="/img/Main20-TN-New.jpeg"/>
          <h1 className="videoName">Swaminathan</h1>
          <p className="videoDes">New York, premium visual grading.</p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="Recentvideo-container2">
        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main24.mp4" poster="/img/Main24-TN-New.jpeg"/>
          <h1 className="videoName">Vinusha Devi</h1>
          <p className="videoDes">The tone of glow and orange.</p>
        </div>

        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main18.mp4" poster="/img/Main18-TN-New.jpeg"/>
          <h1 className="videoName">VJ Annamalai</h1>
          <p className="videoDes">The Role of Silence — from Skyfall.</p>
        </div>

        <div className="Recentvideo-card">
          <LazyVideo src="/video/Main27.mp4" poster="/img/Main27-TN-New.jpeg"/>
          <h1 className="videoName">Dharani</h1>
          <p className="videoDes">
            A saree tells the story the heart sings.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecentWorks;
