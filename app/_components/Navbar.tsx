"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "../content";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./icons";
import styles from "./Navbar.module.css";

const navItems = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  // Hide while scrolling down, reveal on any scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
      if (y < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={styles.header} data-hidden={hidden && !menuOpen}>
      <div className={styles.pill}>
        <a href="#top" className={styles.logo} onClick={close} aria-label="Yash Khatri, back to top">
          YK
        </a>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={active === item.id ? "true" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className={`btn btn-lime ${styles.cta}`} data-magnetic>
          Hire me
          <ArrowUpRight size={15} />
        </a>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div id="mobile-menu" className={styles.overlay} data-open={menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile">
          <ul className={styles.overlayLinks}>
            {navItems.map((item, i) => (
              <li key={item.id} style={{ "--i": i } as React.CSSProperties}>
                <a href={`#${item.id}`} onClick={close}>
                  <span className={styles.overlayIndex}>0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.overlayFoot}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.resume} download={profile.resumeFileName} className="btn btn-lime" onClick={close}>
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
