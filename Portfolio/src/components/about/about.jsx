import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "@fontsource-variable/inter"; 
import "./about.css";

const BIO =
  "A passionate Video Editor who turns boring clips into " +
  "scroll-stopping magic. I'm a self-starting video editor and content creator, " +
  "freelancing, with over 3 years of experience. I love mixing elegance with " +
  "chaos, professionalism with fun, and the everyday with the extraordinary. " +
  "Let's create something amazing together.";
const WORDS = BIO.split(/\s+/);

export default function About() {
  const titleRef = useRef(null);
  const sectionRef = useRef(null);
  const bioRef = useRef(null);

  useLayoutEffect(() => {
    const title = titleRef.current;
    const section = sectionRef.current;
    if (!title || !section) return;

    const update = () => {
      const cs = getComputedStyle(title);
      const lineH = parseFloat(cs.lineHeight) || title.offsetHeight / 3;
      const pin = -(title.offsetHeight - lineH) - 1;
      section.style.setProperty("--about-pin", `${Math.min(0, pin)}px`);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(title);
    document.fonts?.ready.then(update);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const bio = bioRef.current;
    const section = sectionRef.current;
    if (!bio || !section) return;
    const words = Array.from(bio.querySelectorAll(".about-word"));
    const set = (i, v) => words[i].style.setProperty("--w", v.toFixed(3));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((_, i) => set(i, 1));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = section.getBoundingClientRect();
      const total = r.height - vh * 1.15;
      const t = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const pos = t * words.length;
      for (let i = 0; i < words.length; i++) {
        set(i, Math.min(1, Math.max(0, pos - i)));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.fonts?.ready.then(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="about-sec" id="about" ref={sectionRef}>
      <div className="about-sec__head">
        <h2 className="about-sec__title" ref={titleRef}>
          ASHIF - A video editor who turns boring clips into scroll stopping magic.
        </h2>
        {/* <span className="about-sec__label">— Ashif —</span> */}
      </div>

      <div className="about-sec__body">
        <p className="about-sec__bio" ref={bioRef}>
          {WORDS.map((w, i) => (
            <Fragment key={i}>
              <span className="about-word">{w}</span>{" "}
            </Fragment>
          ))}
        </p>
        <Link className="about-sec__link" to="/#contact">
          Get in touch <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}