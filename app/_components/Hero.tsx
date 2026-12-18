"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { heroStats, profile } from "../content";
import { ArrowDown, ArrowUpRight, DownloadIcon } from "./icons";
import SceneBoundary from "./SceneBoundary";
import styles from "./Hero.module.css";

gsap.registerPlugin(SplitText);
// Keep animations on real time: on a slow first frame (3D warming up) the intro
// should finish on schedule rather than stall in slow motion.
gsap.ticker.lagSmoothing(0);

// three.js is heavy, so the 3D scene loads after the page is interactive.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const loader = el.querySelector<HTMLElement>("[data-loader]");
      const count = el.querySelector<HTMLElement>("[data-loader-count]");
      const bar = el.querySelector<HTMLElement>("[data-loader-bar]");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(loader, { autoAlpha: 0 });
        return;
      }

      // The full loader plays once per browser session.
      let seen = false;
      try {
        seen = sessionStorage.getItem("intro-seen") === "1";
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        // Storage blocked: just play the intro.
      }

      const chars = SplitText.create(el.querySelectorAll("[data-hero-line]"), {
        type: "chars",
        charsClass: styles.char,
      }).chars;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      if (seen) {
        gsap.set(loader, { autoAlpha: 0 });
      } else {
        const progress = { value: 0 };
        tl.to(progress, {
          value: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count) count.textContent = String(Math.round(progress.value)).padStart(3, "0");
          },
        })
          .to(bar, { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
          .to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=0.15")
          .set(loader, { autoAlpha: 0 });
      }

      tl.from(chars, { yPercent: 120, rotate: 6, duration: 1.3, stagger: 0.045 }, seen ? 0.1 : "-=0.55")
        .from("[data-hero-scene]", { autoAlpha: 0, scale: 0.6, duration: 2 }, "<")
        .from("[data-hero-fade]", { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, "<0.35");
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.loader} data-loader aria-hidden="true">
        <span className={styles.loaderName}>{profile.name}</span>
        <span className={styles.loaderCount} data-loader-count>
          000
        </span>
        <span className={styles.loaderBar} data-loader-bar />
      </div>

      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.scene} data-hero-scene aria-hidden="true">
        <SceneBoundary>
          <HeroScene />
        </SceneBoundary>
      </div>

      <div className={`container ${styles.inner}`}>
        <p className={styles.status} data-hero-fade>
          <span className={styles.pulse} />
          Available for new projects
        </p>

        <h1 id="hero-title" className={styles.name}>
          <span className={styles.line}>
            <span data-hero-line>{profile.firstName}</span>
          </span>
          <span className={`${styles.line} ${styles.lineOutline}`}>
            <span data-hero-line>{profile.lastName}</span>
          </span>
          <span className="visually-hidden">, {profile.role}</span>
        </h1>

        <div className={styles.row}>
          <p className={styles.intro} data-hero-fade>
            <strong>{profile.role}</strong> building fast, scalable web apps with Next.js, React and
            Node.js. Currently shipping products at <span className="lime">{profile.company}</span>.
          </p>
          <div className={styles.actions} data-hero-fade>
            <a href="#work" className="btn btn-lime" data-magnetic>
              View my work
              <ArrowUpRight />
            </a>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="btn btn-ghost"
              data-magnetic
            >
              <DownloadIcon />
              Download CV
            </a>
          </div>
        </div>

        <div className={styles.bottom} data-hero-fade>
          <dl className={styles.stats}>
            {heroStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <a href="#about" className={styles.scroll} data-magnetic>
            <ArrowDown />
            <span className="visually-hidden">Scroll to about</span>
          </a>
        </div>
      </div>
    </section>
  );
}
