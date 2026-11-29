import { useLayoutEffect, useRef } from "react";
import Carousel from "../carousel/carousel";
import About from "./about";
import "./about.css";

export default function HeroAbout() {
  const stackRef = useRef(null);
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const stack = stackRef.current;
    const hero = heroRef.current;
    if (!stack || !hero) return;

    const update = () => {
      const pin = Math.min(0, window.innerHeight - hero.offsetHeight);
      stack.style.setProperty("--hero-pin", `${pin}px`);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(hero);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="hero-stack" ref={stackRef}>
      <div className="hero-stack__hero" ref={heroRef}>
        <Carousel />
      </div>
      <About />
    </div>
  );
}