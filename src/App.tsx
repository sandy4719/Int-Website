import React, { useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./index.css";

gsap.registerPlugin(ScrollTrigger);

interface Accent {
  name: string;
  hex: string;
}

const ACCENTS: Accent[] = [
  { name: "Volt", hex: "#C6FF3D" },
  { name: "Ember", hex: "#FF5A3C" },
  { name: "Ice", hex: "#5AD8FF" },
  { name: "Bone", hex: "#F4F1EA" },
];

export default function App() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const colorRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [accent, setAccent] = useState<Accent>(ACCENTS[0]);

  // Smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time: number) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => lenis.destroy();
  }, []);

  // Custom cursor
  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const move = (e: MouseEvent) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      gsap.to(ring, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power3.out",
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // Scroll-triggered reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".detail-text", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: detailRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".swatch-row", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: colorRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".cta-text", {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="site"
      style={{ "--accent": accent.hex } as React.CSSProperties}
    >
      {/* Custom cursor */}
      <div ref={cursorDotRef} className="cursor-dot" />
      <div ref={cursorRingRef} className="cursor-ring" />

      {/* Nav */}
      <nav className="nav">
        <span className="wordmark">SRM</span>
        <span className="nav-link">Explore</span>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="hero">
        <div className="spline-wrap">
          <Spline scene="https://prod.spline.design/XM5UaYKfD8vlPtB9/scene.splinecode" />
        </div>
        <div className="hero-copy">
          <h1>Step Into SRM</h1>
          <p className="scroll-hint">Scroll</p>
        </div>
      </section>

      {/* Detail */}
      <section ref={detailRef} className="detail">
        <p className="detail-text">Engineered for impact.</p>
      </section>

      {/* Color swap */}
      <section ref={colorRef} className="color-section">
        <h2 className="swatch-row">Choose your edge</h2>
        <div className="swatches swatch-row">
          {ACCENTS.map((a) => (
            <button
              key={a.name}
              className={`swatch ${accent.name === a.name ? "active" : ""}`}
              style={{ background: a.hex }}
              onClick={() => setAccent(a)}
              aria-label={a.name}
            />
          ))}
        </div>
        <p className="swatch-row accent-label">{accent.name}</p>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="cta">
        <h2 className="cta-text">Own the ground.</h2>
        <button className="cta-btn cta-text">Explore SRM</button>
      </section>
    </div>
  );
}
