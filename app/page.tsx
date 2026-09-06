"use client";

import { useState, useEffect } from "react";
import AboutSection from "./components/about";
import HeroSection from "./components/hero";
import PortfolioSection from "./components/portfolioSection";
import ContactSection from "./components/contact";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"violet" | "cyber">("violet");

  // Load saved theme and clear any old white theme cache
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "cyber") {
      setTheme("cyber");
      document.body.classList.remove("light-theme");
      document.body.classList.add("cyber-theme");
    } else {
      setTheme("violet");
      document.body.classList.remove("light-theme");
      document.body.classList.remove("cyber-theme");
      localStorage.setItem("portfolio-theme", "violet");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "violet" ? "cyber" : "violet";
    setTheme(next);
    localStorage.setItem("portfolio-theme", next);
    if (next === "cyber") {
      document.body.classList.remove("light-theme");
      document.body.classList.add("cyber-theme");
    } else {
      document.body.classList.remove("light-theme");
      document.body.classList.remove("cyber-theme");
    }
  };

  // Track active section accurately based on viewport checkpoint
  useEffect(() => {
    const sections = ["home", "about", "skills", "portfolio", "contact"];

    const handleScroll = () => {
      // 1. If near top of page
      if (window.scrollY < 80) {
        setActiveSection("home");
        return;
      }

      // 2. If near bottom of page
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 100) {
        setActiveSection("contact");
        return;
      }

      // 3. Focal checkpoint: 38% from top of viewport
      const checkpoint = window.innerHeight * 0.38;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= checkpoint && rect.bottom > checkpoint) {
            setActiveSection(id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main
      style={{
        background: "#080810",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <HeroSection activeSection={activeSection} theme={theme} />
      <AboutSection theme={theme} />
      <PortfolioSection activeSection={activeSection} theme={theme} />
      <ContactSection
        activeSection={activeSection}
        handleNavClick={handleNavClick}
        toggleTheme={toggleTheme}
        theme={theme}
      />
    </main>
  );
}
