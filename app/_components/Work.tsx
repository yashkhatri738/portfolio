"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../content";
import { ArrowUpRight, GithubIcon } from "./icons";
import styles from "./Work.module.css";

gsap.registerPlugin(ScrollTrigger);

const total = String(projects.length).padStart(2, "0");

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  // On wide screens, vertical scrolling slides the gallery sideways.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current;
      if (!el || !section.current) return;
      const distance = () => el.scrollWidth - window.innerWidth;

      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="work" className={styles.work} aria-labelledby="work-title">
      <div ref={track} className={styles.track}>
        <div className={styles.intro}>
          <span className="tag">Selected work</span>
          <h2 id="work-title" className={`title ${styles.title}`}>
            Things I&apos;ve <span className="accent-text">built.</span>
          </h2>
          <p className="lead">
            {projects.length} projects, from full-stack platforms with dashboards and auth to
            pixel-perfect UI clones.
          </p>
          <p className={styles.hint} aria-hidden="true">
            Scroll to explore
            <span className={styles.hintLine} />
          </p>
        </div>

        {projects.map((project, i) => (
          <article
            key={project.title}
            className={`spotlight ${styles.card}`}
            style={{ "--accent": project.accent } as React.CSSProperties}
          >
            <a
              href={project.live.href}
              target="_blank"
              rel="noreferrer"
              className={styles.shot}
              data-cursor-label="Visit"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                src={project.image}
                alt=""
                sizes="(min-width: 1024px) 620px, 100vw"
                className={styles.shotImg}
              />
            </a>

            <div className={styles.body}>
              <div className={styles.meta}>
                <span className={styles.index}>
                  {String(i + 1).padStart(2, "0")} / {total}
                </span>
                <span>{project.year}</span>
                {project.featured && <span className={styles.featured}>Featured</span>}
              </div>

              <h3 className={styles.name}>{project.title}</h3>
              <p className={styles.summary}>{project.summary}</p>

              <ul className={styles.tags}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className={styles.links}>
                <a
                  href={project.live.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn btn-lime ${styles.linkBtn}`}
                >
                  {project.live.label}
                  <ArrowUpRight size={15} />
                  <span className="visually-hidden"> for {project.title} (opens in a new tab)</span>
                </a>
                {project.extra && (
                  <a
                    href={project.extra.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn btn-ghost ${styles.linkBtn}`}
                  >
                    {project.extra.label}
                    <ArrowUpRight size={15} />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
                <a
                  href={project.source}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn btn-ghost ${styles.linkBtn} ${styles.iconBtn}`}
                  aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
                  title="Source code"
                >
                  <GithubIcon size={18} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.progress} aria-hidden="true">
        <div ref={bar} className={styles.progressBar} />
      </div>
    </section>
  );
}
