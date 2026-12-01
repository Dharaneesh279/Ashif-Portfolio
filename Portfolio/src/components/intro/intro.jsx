import { useCallback, useEffect, useRef, useState } from "react";
import "./intro.css";
import { getVideoUrl } from "../../utils/video";

if (
  typeof window !== "undefined" &&
  window.location.hash &&
  window.location.hash !== "#/"
) {
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}#/`
  );
}

const HOLD_MS = 200;
const FADE_MS = 1400;
const MAX_WAIT_MS = 10000;
const END_EARLY_S = 0.1;
const READY_WAIT_MS = 3000;

const pageReady = () =>
  new Promise((resolve) => {
    const cap = setTimeout(resolve, READY_WAIT_MS);
    const finish = () => {
      clearTimeout(cap);
      resolve();
    };
    const fontsThenFinish = () =>
      (document.fonts?.ready ?? Promise.resolve()).then(finish, finish);

    if (document.readyState === "complete") fontsThenFinish();
    else window.addEventListener("load", fontsThenFinish, { once: true });
  });

const MOBILE_QUERY = "(max-width: 767px) and (orientation: portrait)";

export default function Intro({
  src = "/video/intro_1-New.mov",
  mobileSrc = "/video/vertical_intro.mov",
}) {
  const [videoSrc] = useState(() =>
    typeof window !== "undefined" && window.matchMedia?.(MOBILE_QUERY).matches
      ? mobileSrc
      : src
  );
  const [phase, setPhase] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "playing"
  );
  const videoRef = useRef(null);
  const timers = useRef([]);
  const fadeStarted = useRef(false);

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };

  const startFade = useCallback((delay = 0) => {
    if (fadeStarted.current) return;
    fadeStarted.current = true;
    timers.current.push(
      setTimeout(() => {
        pageReady().then(() => setPhase("fading"));
      }, delay)
    );
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [phase === "done"]);

  useEffect(() => {
    if (phase !== "playing") return;
    const pending = timers.current;
    videoRef.current?.play?.().catch(() => startFade(0));
    later(() => startFade(0), MAX_WAIT_MS);
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;
    const video = videoRef.current;
    if (!video) return;
    let raf;
    const watch = () => {
      const { duration, currentTime } = video;
      if (Number.isFinite(duration) && duration > 0 && currentTime >= duration - END_EARLY_S) {
        video.pause();
        startFade(HOLD_MS);
        return;
      }
      raf = requestAnimationFrame(watch);
    };
    raf = requestAnimationFrame(watch);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (phase !== "fading") return;
    later(() => setPhase("done"), FADE_MS + 150);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`intro ${phase === "fading" ? "intro--fade" : ""}`}
      data-lenis-prevent
      aria-hidden="true"
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && phase === "fading") setPhase("done");
      }}
    >
      <video
        ref={videoRef}
        className="intro__video"
        src={getVideoUrl(videoSrc)}
        muted
        autoPlay
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={() => startFade(HOLD_MS)}
        onError={() => startFade(0)}
      />
    </div>
  );
}