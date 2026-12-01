import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import LazyVideo from "../LazyVideo/LazyVideo";
import { getVideoUrl } from "../../utils/video";
import "../recent/recent.css"; 
import "./beforeAfter.css";

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const parseRatio = (value) => {
  if (typeof value === "number") return value;
  const [w, h] = String(value).split("/").map((s) => parseFloat(s));
  return w > 0 && h > 0 ? w / h : 16 / 9;
};

const whenReady = (video) =>
  new Promise((resolve) => {
    if (video.readyState >= 3) return resolve();
    const done = () => {
      video.removeEventListener("canplay", done);
      video.removeEventListener("loadeddata", done);
      resolve();
    };
    video.addEventListener("canplay", done);
    video.addEventListener("loadeddata", done);
  });

const ABOUT_TEXT2 = [
  "Where visuals speak, poetry is born.",
  "Every frame is a line,",
  "every cut is a feeling.",
  "In the edits, unspoken stories bloom",
  "softly like a poem in motion.",
];

export default function BeforeAfterVideoSlider({
  beforeSrc,
  afterSrc,
  poster,
  aspectRatio = "16 / 9", 
  maxWidth = "1200px",
  beforeLabel = "Before",
  afterLabel = "After",
  title,
  description,
  videos = [],
}) {
  const containerRef = useRef(null);
  const beforeRef = useRef(null); 
  const afterRef = useRef(null);
  const draggingRef = useRef(false);
  const wantPlayRef = useRef(false);
  const userPausedRef = useRef(false);
  const playTokenRef = useRef(0);

  const [ratio, setRatio] = useState(() => parseRatio(aspectRatio));
  const [pos, setPos] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [showHint, setShowHint] = useState(true);

  /* ---------- playback ---------- */

  const playBoth = useCallback(async () => {
    const a = afterRef.current;
    const b = beforeRef.current;
    if (!a || !b) return;

    const token = ++playTokenRef.current;
    wantPlayRef.current = true;

    // Start both only once both have buffered, so they begin together.
    await Promise.all([whenReady(a), whenReady(b)]);
    if (token !== playTokenRef.current || !wantPlayRef.current) return;

    if (Math.abs(b.currentTime - a.currentTime) > 0.05) {
      b.currentTime = a.currentTime;
    }
    b.playbackRate = 1;

    try {
      await Promise.all([a.play(), b.play()]);
      if (token === playTokenRef.current) setIsPlaying(true);
    } catch (err) {
      // A pause() that interrupts a pending play() is not a real failure.
      if (err?.name === "AbortError") return;
      a.pause();
      b.pause();
      wantPlayRef.current = false;
      setIsPlaying(false);
    }
  }, []);

  const pauseBoth = useCallback(() => {
    playTokenRef.current++;
    wantPlayRef.current = false;
    afterRef.current?.pause();
    beforeRef.current?.pause();
    if (beforeRef.current) beforeRef.current.playbackRate = 1;
    setIsPlaying(false);
  }, []);

  const restartBoth = useCallback(() => {
    const a = afterRef.current;
    const b = beforeRef.current;
    if (!a || !b) return;
    a.currentTime = 0;
    b.currentTime = 0;
    playBoth();
  }, [playBoth]);

  const togglePlay = () => {
    if (isPlaying) {
      userPausedRef.current = true;
      pauseBoth();
    } else {
      userPausedRef.current = false;
      playBoth();
    }
  };

  // Buffering: if one video genuinely stalls, hold the other until it recovers.
  // Stalls caused by our own seeks are ignored so the two never ping-pong.
  const handleWaiting = (otherRef) => (e) => {
    if (e.currentTarget.seeking) return;
    if (wantPlayRef.current) otherRef.current?.pause();
  };
  const handlePlaying = (otherRef) => () => {
    const o = otherRef.current;
    if (wantPlayRef.current && o && o.paused && !o.ended && !o.seeking) {
      o.play().catch(() => {});
    }
  };

  // Only the graded video can ever play sound.
  useEffect(() => {
    if (beforeRef.current) beforeRef.current.muted = true;
    if (afterRef.current) afterRef.current.muted = muted;
  }, [muted]);

  // Keep the raw video locked to the graded one while playing.
  useEffect(() => {
    if (!isPlaying) return;
    let raf;
    let lastSeek = 0;
    const tick = () => {
      const a = afterRef.current;
      const b = beforeRef.current;
      if (a && b && !a.paused && !a.seeking && !b.seeking) {
        const diff = b.currentTime - a.currentTime; // + = raw is ahead
        const abs = Math.abs(diff);
        const now = performance.now();

        if (abs > 0.35 && now - lastSeek > 1000) {
          // Far off: one hard re-sync (rate limited so it can't loop).
          b.currentTime = a.currentTime;
          b.playbackRate = 1;
          lastSeek = now;
        } else if (abs > 0.04) {
          // Slightly off: speed up / slow down the raw video a touch.
          b.playbackRate = clamp(1 - diff * 1.5, 0.92, 1.08);
        } else if (b.playbackRate !== 1) {
          b.playbackRate = 1;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying]);

  // Play only while on screen (saves battery / data on mobile).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPausedRef.current) playBoth();
        } else {
          pauseBoth();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playBoth, pauseBoth]);

  /* ---------- slider interaction ---------- */

  const updateFromEvent = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    setPos(clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100));
  };

  const onPointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setShowHint(false);
    updateFromEvent(e);
  };
  const onPointerMove = (e) => {
    if (draggingRef.current) updateFromEvent(e);
  };
  const endDrag = (e) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setPos((p) => clamp(p - step, 0, 100));
    else if (e.key === "ArrowRight") setPos((p) => clamp(p + step, 0, 100));
    else if (e.key === "Home") setPos(0);
    else if (e.key === "End") setPos(100);
    else return;
    e.preventDefault();
    setShowHint(false);
  };

  const stop = (e) => e.stopPropagation();

  // Match the player to the video's real shape so nothing is cropped.
  const handleMetadata = (e) => {
    const { videoWidth, videoHeight } = e.currentTarget;
    if (videoWidth && videoHeight) setRatio(videoWidth / videoHeight);
  };

  return (
    <section className="ba-section">
      {/* Background photo: covers the whole component (heading, player and the 6 videos).
          To change it, replace /public/img/ColorGrading-BG.jpg or edit the path below. */}
      <img
        className="ba-bg"
        src="/img/beforeAfter-BG_new.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <div className="ba-scrim" aria-hidden="true" />

      {/* Graded-video section: heading + before/after player on the orange gradient */}
      <div className="ba-hero">
        {/* Heading: left aligned, same look as the other sections */}
        {(title || description) && (
          <div className="ba-heading">
            {title && <h2 className="ba-title">{title}</h2>}
          </div>
        )}

        {/* Player stays centred. Its width is limited by screen height, so heading + player fit one screen */}
        <div
          className="ba-wrap"
          style={{
            maxWidth,
            width: `min(calc(100% - 2 * var(--ba-gutter)), calc((100vh - var(--ba-overhead)) * ${ratio}))`,
          }}
        >
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Drag to compare the raw video with the color graded video"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
            style={{ aspectRatio: ratio }}
            className="ba-player"
          >
            {/* AFTER (graded, MASTER) – full frame underneath, visible on the right */}
            <video
              ref={afterRef}
              src={getVideoUrl(afterSrc)}
              poster={poster}
              className="ba-video"
              muted
              playsInline
              preload="auto"
              draggable={false}
              disablePictureInPicture
              onLoadedMetadata={handleMetadata}
              onEnded={restartBoth}
              onWaiting={handleWaiting(beforeRef)}
              onPlaying={handlePlaying(beforeRef)}
            />

            {/* BEFORE (raw, follower) – on top, clipped to the left of the divider */}
            <video
              ref={beforeRef}
              src={getVideoUrl(beforeSrc)}
              poster={poster}
              className="ba-video"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              muted
              playsInline
              preload="auto"
              draggable={false}
              disablePictureInPicture
              onWaiting={handleWaiting(afterRef)}
              onPlaying={handlePlaying(afterRef)}
            />

            {/* Divider + handle */}
            <div className="ba-divider" style={{ left: `${pos}%` }}>
              <div className="ba-line" />
              <div className="ba-handle">
                <svg
                  viewBox="0 0 24 24"
                  className="ba-handle-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 7l-5 5 5 5" />
                  <path d="M15 7l5 5-5 5" />
                </svg>
              </div>
            </div>

            {/* Labels */}
            <span className={`ba-pill ba-label ba-label--left ${pos < 14 ? "ba-hidden" : ""}`}>
              {beforeLabel}
            </span>
            <span className={`ba-pill ba-label ba-label--right ${pos > 86 ? "ba-hidden" : ""}`}>
              {afterLabel}
            </span>

            {/* Hint */}
            <span className={`ba-pill ba-hint ${showHint ? "" : "ba-hidden"}`}>
              drag to compare
            </span>

            {/* Play / pause */}
            <button
              type="button"
              onPointerDown={stop}
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause both videos" : "Play both videos"}
              className="ba-btn ba-btn--play"
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="ba-btn-icon" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ba-btn-icon" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              )}
            </button>

            {/* Sound on / off (graded video's audio only) */}
            <button
              type="button"
              onPointerDown={stop}
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              className="ba-btn ba-btn--sound"
            >
              <svg
                viewBox="0 0 24 24"
                className="ba-btn-icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
                {muted ? (
                  <>
                    <path d="m16 9 5 6" />
                    <path d="m21 9-5 6" />
                  </>
                ) : (
                  <>
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* More graded videos, rows of 3 like Recent Works */}
      {/* ROW 1 */}
      <div className="beforeAfter-container1">
        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading1.mp4"poster="/img/ColorGrading1-TN.png"/>
        </div>

        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading2.mp4" poster="/img/ColorGrading2-TN.png"/>
        </div>

        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading3.mp4" poster="/img/ColorGrading3-TN.png"/>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="beforeAfter-container2">
        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading4.mp4" poster="/img/ColorGrading4-TN.png"/>
        </div>

        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading5.mp4" poster="/img/ColorGrading5-TN.png"/>
        </div>

        <div className="beforeAfter-card">
          <LazyVideo src="/video/ColorGrading6.mp4" poster="/img/ColorGrading6-TN.png"/>
        </div>
      </div>

      {/* Poem, bottom left */}
      <p className="ba-poem">
        {ABOUT_TEXT2.map((line, i) => (
          <Fragment key={i}>
            {line}
            <br />
          </Fragment>
        ))}
      </p>
    </section>
  );
}