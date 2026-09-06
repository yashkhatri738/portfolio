"use client";

import { useEffect, useRef, useState } from "react";

interface Project {
  id: number;
  title: string;
  tech: string;
  tag: string;
  tags?: string[];
  img: string;
  github: string;
  live: string;
  adminLive?: string;
  color: string;
  desc: string;
  year: string;
  highlights?: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Foodiffin",
    tech: "Next.js",
    tag: "Next.js",
    tags: ["Next.js", "React"],
    img: "/foodiffin.png",
    github: "https://github.com/yashkhatri738/foodiffin",
    live: "https://foodiffin.vercel.app/",
    adminLive: "https://foodiffin.vercel.app/admin/dashboard",
    color: "#f97316",
    desc: "Full-stack food ordering & tiffin subscription platform with restaurant management, order handling, and custom restaurant admin dashboard created via profile section.",
    year: "2025",
    highlights: [
      "Next.js",
      "Admin Dashboard",
      "Tiffin Subscriptions",
      "Restaurant Mgmt",
    ],
  },
  {
    id: 2,
    title: "HireNest (Job Portal)",
    tech: "Next.js",
    tag: "Next.js",
    tags: ["Next.js", "React"],
    img: "/HireNest.png",
    github: "https://github.com/yashkhatri738/hire-seek-pulse",
    live: "https://hire-seek-pulse.vercel.app/",
    color: "#3b82f6",
    desc: "Full-stack job portal with role-based auth, job listings, application workflow, and recruiter dashboard.",
    year: "2025",
    highlights: [
      "Next.js",
      "Role-based Auth",
      "Job Listings",
      "Applications",
    ],
  },
  {
    id: 3,
    title: "Crypto Clone",
    tech: "React.js",
    tag: "React",
    tags: ["React"],
    img: "/Screenshot (30).png",
    github: "https://github.com/yashkhatri738/Crypto_clone",
    live: "https://yash-crypto.netlify.app/",
    color: "#f7931a",
    desc: "Live crypto tracker with real-time prices, charts & market data.",
    year: "2024",
    highlights: ["React.js", "Crypto APIs", "Real-time Charts"],
  },
  {
    id: 4,
    title: "YouTube Clone",
    tech: "React.js",
    tag: "React",
    tags: ["React"],
    img: "/Screenshot (29).png",
    github:
      "https://github.com/yashkhatri738/YouTube_Clone/tree/main/YouTube_clone",
    live: "https://yash-khatri-yt.netlify.app/",
    color: "#ff0000",
    desc: "Full YouTube UI clone with search, video player & responsive layout.",
    year: "2024",
    highlights: ["React.js", "YouTube API", "Video Player"],
  },
  {
    id: 5,
    title: "E-Commerce Store",
    tech: "React.js",
    tag: "React",
    tags: ["React"],
    img: "/Screenshot (108).png",
    github: "https://github.com/yashkhatri738/ColorGenreto",
    live: "https://yash-e-store.netlify.app/",
    color: "#10b981",
    desc: "Shopping app with cart, product listing and smooth UX.",
    year: "2024",
    highlights: ["React.js", "Cart System", "Responsive Store"],
  },
  {
    id: 6,
    title: "ColorGenretor",
    tech: "CSS / JS",
    tag: "CSS",
    tags: ["CSS"],
    img: "/Color.png",
    github: "https://github.com/yashkhatri738/ColorGenretor",
    live: "https://color-genretor.vercel.app/",
    color: "#a78bfa",
    desc: "Random color palette generator with copy-to-clipboard and live preview.",
    year: "2023",
    highlights: ["Vanilla JS", "Color Palettes", "Clipboard API"],
  },
  {
    id: 7,
    title: "Food Web",
    tech: "HTML / CSS",
    tag: "HTML",
    tags: ["HTML"],
    img: "/Screenshot (111).png",
    github: "https://github.com/yashkhatri738/Food_web",
    live: "https://yashkhatri738.github.io/Food_web/",
    color: "#f59e0b",
    desc: "Restaurant landing page with responsive design and smooth navigation.",
    year: "2023",
    highlights: ["HTML5", "Modern CSS", "Landing Page"],
  },
  {
    id: 8,
    title: "Netflix Clone",
    tech: "React.js",
    tag: "React",
    tags: ["React"],
    img: "/laptop_thumbnail.png",
    github:
      "https://github.com/yashkhatri738/Netflix-React/tree/main/netflix_react",
    live: "https://nettfflix-clone.netlify.app/",
    color: "#e50914",
    desc: "Netflix UI with auth flow, movie browsing and responsive player.",
    year: "2024",
    highlights: ["React.js", "Movie Browser", "Responsive Player"],
  },
];

const filters = ["All", "Next.js", "React", "CSS", "HTML"];

function useInView(ref: React.RefObject<HTMLElement | null>, threshold = 0.1) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function ProjectCard({
  project,
  index,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const isOptionsVisible = hovered || showOptions;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -10, y: dx * 10 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleCardClick = () => {
    // On mobile / click: Toggle options overlay instead of redirecting!
    setShowOptions((prev) => !prev);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${isOptionsVisible ? -8 : 0}px)`
          : "translateY(50px)",
        transition: inView
          ? `opacity 0.6s ease ${index * 0.1}s, transform 0.08s ease`
          : `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
        cursor: "pointer",
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        background: "#0d0d18",
        border: `1px solid ${isOptionsVisible ? project.color + "50" : "rgba(255,255,255,0.07)"}`,
        boxShadow: isOptionsVisible
          ? `0 20px 60px ${project.color}25, 0 0 0 1px ${project.color}30`
          : "none",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: "16/9",
        }}
      >
        <img
          src={project.img}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.5s ease",
            transform: isOptionsVisible ? "scale(1.06)" : "scale(1)",
          }}
        />

        {/* Gradient overlay always */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, rgba(13,13,24,0.95) 0%, rgba(13,13,24,0.2) 60%, transparent 100%)`,
          }}
        />

        {/* Colored tint on hover / options */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: project.color + "15",
            opacity: isOptionsVisible ? 1 : 0,
            transition: "opacity 0.4s",
          }}
        />

        {/* Year badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            padding: "3px 10px",
            borderRadius: "20px",
            background: "rgba(0,0,0,0.6)",
            border: "1px solid rgba(255,255,255,0.1)",
            fontSize: "11px",
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Outfit', sans-serif",
            backdropFilter: "blur(8px)",
          }}
        >
          {project.year}
        </div>

        {/* Tech badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            padding: "3px 10px",
            borderRadius: "20px",
            background: project.color + "22",
            border: `1px solid ${project.color}50`,
            fontSize: "11px",
            color: project.color,
            fontFamily: "'Outfit', sans-serif",
            backdropFilter: "blur(8px)",
            fontWeight: 500,
          }}
        >
          {project.tech}
        </div>

        {/* Action buttons overlay (Hover on desktop, Tap/Click on mobile) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: isOptionsVisible ? "rgba(10, 10, 22, 0.82)" : "transparent",
            backdropFilter: isOptionsVisible ? "blur(8px)" : "none",
            WebkitBackdropFilter: isOptionsVisible ? "blur(8px)" : "none",
            opacity: isOptionsVisible ? 1 : 0,
            transform: isOptionsVisible ? "scale(1)" : "scale(0.96)",
            pointerEvents: isOptionsVisible ? "auto" : "none",
            transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
            zIndex: 10,
            padding: "16px",
          }}
          onClick={(e) => {
            e.stopPropagation();
            setShowOptions(false);
          }}
        >
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.75)",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              marginBottom: "12px",
            }}
          >
            Project Options
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* View Code (GitHub) */}
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              title="View Code on GitHub"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "8px 15px",
                borderRadius: "24px",
                background: "rgba(20, 20, 32, 0.9)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "#ffffff",
                fontSize: "12.5px",
                fontWeight: 600,
                fontFamily: "'Outfit', sans-serif",
                textDecoration: "none",
                boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(20, 20, 32, 0.9)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span>Code</span>
            </a>

            {/* Live Demo */}
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              title="Open Live Preview"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                padding: "8px 16px",
                borderRadius: "24px",
                background: project.color,
                border: `1px solid ${project.color}`,
                color: "#ffffff",
                fontSize: "12.5px",
                fontWeight: 600,
                fontFamily: "'Outfit', sans-serif",
                textDecoration: "none",
                boxShadow: `0 4px 20px ${project.color}60`,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px) scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>Live Demo</span>
            </a>

            {/* Admin Dashboard */}
            {project.adminLive && (
              <a
                href={project.adminLive}
                target="_blank"
                rel="noreferrer"
                title="Admin Dashboard"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "8px 15px",
                  borderRadius: "24px",
                  background: "rgba(13, 13, 24, 0.95)",
                  border: `1.5px solid ${project.color}`,
                  color: "#ffffff",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  fontFamily: "'Outfit', sans-serif",
                  textDecoration: "none",
                  boxShadow: `0 4px 20px ${project.color}40`,
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.background = project.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(13, 13, 24, 0.95)";
                }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                </svg>
                <span>Admin</span>
              </a>
            )}
          </div>

          {/* Dismiss hint on mobile */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowOptions(false);
            }}
            style={{
              marginTop: "12px",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "12px",
              color: "rgba(255,255,255,0.65)",
              fontSize: "10.5px",
              fontFamily: "'Outfit', sans-serif",
              cursor: "pointer",
              padding: "4px 10px",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span>✕</span> Tap to close options
          </button>
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "18px 20px 20px" }}>
        {/* Colored accent bar */}
        <div
          style={{
            width: isOptionsVisible ? "48px" : "24px",
            height: "2px",
            background: project.color,
            borderRadius: "2px",
            marginBottom: "12px",
            transition: "width 0.4s ease",
            boxShadow: isOptionsVisible ? `0 0 10px ${project.color}80` : "none",
          }}
        />

        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "16px",
            fontWeight: 700,
            color: "#fff",
            margin: "0 0 8px",
            letterSpacing: "0.01em",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "12.5px",
            color: "rgba(255,255,255,0.4)",
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          {project.desc}
        </p>

        {/* Highlight tags */}
        {project.highlights && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
              marginTop: "12px",
            }}
          >
            {project.highlights.map((h) => (
              <span
                key={h}
                style={{
                  fontSize: "10.5px",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  background: `${project.color}15`,
                  border: `1px solid ${project.color}35`,
                  color: "rgba(255,255,255,0.75)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                {h}
              </span>
            ))}
          </div>
        )}

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "16px",
            paddingTop: "14px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap",
            }}
          >
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.4)",
                fontFamily: "'Outfit'",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.4)")
              }
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              Code
            </a>
            <span style={{ color: "rgba(255,255,255,0.1)", fontSize: "11px" }}>
              ·
            </span>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                fontSize: "11px",
                color: project.color,
                fontFamily: "'Outfit'",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontWeight: 500,
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live
            </a>
            {project.adminLive && (
              <>
                <span
                  style={{ color: "rgba(255,255,255,0.1)", fontSize: "11px" }}
                >
                  ·
                </span>
                <a
                  href={project.adminLive}
                  target="_blank"
                  rel="noreferrer"
                  title="Admin Dashboard (Manage restaurants, subscriptions, orders)"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    fontSize: "11px",
                    color: project.color,
                    fontFamily: "'Outfit'",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.textDecoration = "underline")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.textDecoration = "none")
                  }
                >
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                  Admin
                </a>
              </>
            )}
          </div>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            title="Open Live Preview"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: project.color + "18",
              border: `1px solid ${project.color}40`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: isOptionsVisible ? 1 : 0.6,
              transform: isOptionsVisible ? "rotate(0deg)" : "rotate(-45deg)",
              transition: "all 0.3s ease",
              textDecoration: "none",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke={project.color}
              strokeWidth="2.5"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>
      </div>

      {/* 3D shimmer layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)`,
          pointerEvents: "none",
          borderRadius: "20px",
          opacity: isOptionsVisible ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
    </div>
  );
}

export default function PortfolioSection({
  activeSection,
  theme = "violet",
}: {
  activeSection?: string;
  theme?: "violet" | "cyber";
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, 0.05);
  const [activeFilter, setActiveFilter] = useState("All");

  const getFilterCount = (f: string) => {
    if (f === "All") return projects.length;
    return projects.filter((p) => {
      if (p.tags) return p.tags.includes(f);
      return p.tag === f || p.tech.includes(f);
    }).length;
  };

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => {
          if (p.tags) return p.tags.includes(activeFilter);
          return p.tag === activeFilter || p.tech.includes(activeFilter);
        });

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600&family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />

      <section
        ref={sectionRef}
        className={`section sec3 ${activeSection === "portfolio" ? "active" : ""}`}
        id="portfolio"
        style={{
          position: "relative",
          padding: "120px 0 90px",
          background: "#080810",
          overflow: "hidden",
        }}
      >
        {/* Top divider from Skills */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(167,139,250,0.3), rgba(96,165,250,0.3), transparent)",
            zIndex: 5,
          }}
        />
        {/* Background effects */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "-10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "-5%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 32px",
            position: "relative",
          }}
        >
          {/* Header */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "56px",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(24px)",
              transition: "all 0.7s ease",
            }}
          >
            {/* Pill badge */}
            <div
              className="portfolio-pill-badge"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "5px 16px",
                border: `1px solid ${theme === "cyber" ? "rgba(16,185,129,0.35)" : "rgba(167,139,250,0.25)"}`,
                borderRadius: "40px",
                background: theme === "cyber" ? "rgba(16,185,129,0.08)" : "rgba(167,139,250,0.06)",
                marginBottom: "20px",
              }}
            >
              <div
                className="portfolio-pill-dot"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: theme === "cyber" ? "#10b981" : "#a78bfa",
                  animation: "blink 2s infinite",
                }}
              />
              <span
                className="portfolio-pill-text"
                style={{
                  fontSize: "11px",
                  color: theme === "cyber" ? "#10b981" : "#a78bfa",
                  fontFamily: "'Outfit', sans-serif",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                My Work
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "#fff",
                margin: "0 0 14px",
                lineHeight: 1.1,
              }}
            >
              Selected{" "}
              <span className="portfolio-heading-gradient">
                Projects
              </span>
            </h2>

            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "14.5px",
                color: "rgba(255,255,255,0.4)",
                maxWidth: 480,
                margin: "0 auto 32px",
                lineHeight: 1.7,
              }}
            >
              A collection of projects built with modern web technologies — from
              UI clones to full-stack apps.
            </p>

            {/* Filter tabs */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {filters.map((f) => {
                const count = getFilterCount(f);
                return (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`project-filter-btn ${activeFilter === f ? "project-filter-active" : ""}`}
                    style={{
                      padding: "8px 18px",
                      borderRadius: "40px",
                      border: `1px solid ${
                        activeFilter === f
                          ? theme === "cyber"
                            ? "rgba(16,185,129,0.6)"
                            : "rgba(167,139,250,0.5)"
                          : "rgba(255,255,255,0.08)"
                      }`,
                      background:
                        activeFilter === f
                          ? theme === "cyber"
                            ? "rgba(16,185,129,0.15)"
                            : "rgba(167,139,250,0.12)"
                          : "transparent",
                      color:
                        activeFilter === f
                          ? theme === "cyber"
                            ? "#10b981"
                            : "#a78bfa"
                          : "rgba(255,255,255,0.4)",
                      fontSize: "13px",
                      fontFamily: "'Outfit', sans-serif",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      fontWeight: activeFilter === f ? 500 : 400,
                      outline: "none",
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    {f}
                    <span
                      className={`project-filter-count ${activeFilter === f ? "project-filter-count-active" : ""}`}
                      style={{
                        marginLeft: "6px",
                        padding: "1px 7px",
                        borderRadius: "10px",
                        background:
                          activeFilter === f
                            ? theme === "cyber"
                              ? "rgba(16,185,129,0.25)"
                              : "rgba(167,139,250,0.2)"
                            : "rgba(255,255,255,0.06)",
                        fontSize: "10px",
                        color:
                          activeFilter === f
                            ? theme === "cyber"
                              ? "#10b981"
                              : "#a78bfa"
                            : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                inView={inView}
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            style={{
              textAlign: "center",
              marginTop: "64px",
              opacity: inView ? 1 : 0,
              transition: "opacity 1s ease 0.8s",
            }}
          >
            <p
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "13.5px",
                color: "rgba(255,255,255,0.3)",
                marginBottom: "16px",
              }}
            >
              Want to see more?
            </p>
            <a
              href="https://github.com/yashkhatri738"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 28px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
                color: "#fff",
                textDecoration: "none",
                fontSize: "14px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 500,
                transition: "all 0.25s ease",
                backdropFilter: "blur(10px)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                e.currentTarget.style.borderColor = "rgba(167,139,250,0.4)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              View GitHub Profile
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        {/* Section divider between Projects and Contact */}
        <div
          style={{
            marginTop: "110px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <div
            className="section-divider-line"
            style={{
              width: "100%",
              maxWidth: 1100,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(96,165,250,0.4), rgba(251,113,133,0.4), transparent)",
            }}
          />
        </div>

        <style>{`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
        `}</style>
      </section>
    </>
  );
}
