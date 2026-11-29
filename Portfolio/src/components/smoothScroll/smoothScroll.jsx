import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const booting = useRef(true);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);
  useEffect(() => {
    const id = setTimeout(() => {
      booting.current = false;
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    const target = hash && !booting.current ? document.querySelector(hash) : null;
    let cancelled = false;

    if (target && lenis) {
      const goTo = (attempt) => {
        lenis.scrollTo(target, {
          duration: attempt === 0 ? 1.6 : 0.8,
          onComplete: () => {
            if (cancelled || attempt >= 5) return;
            if (Math.abs(target.getBoundingClientRect().top) > 2) goTo(attempt + 1);
          },
        });
      };
      goTo(0);
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      cancelled = true;
    };
  }, [pathname, hash, key]);
  return children;
}