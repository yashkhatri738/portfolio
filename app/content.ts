import type { StaticImageData } from "next/image";

import foodiffinShot from "../public/foodiffin.png";
import hireNestShot from "../public/HireNest.png";
import cryptoShot from "../public/Screenshot (30).png";
import youtubeShot from "../public/Screenshot (29).png";
import netflixShot from "../public/laptop_thumbnail.png";
import storeShot from "../public/Screenshot (108).png";
import colorShot from "../public/Color.png";
import foodWebShot from "../public/Screenshot (111).png";

export const profile = {
  name: "Yash Khatri",
  firstName: "Yash",
  lastName: "Khatri",
  role: "Full-stack Developer",
  company: "PrimexMeta",
  location: "Delhi, India",
  email: "yashkhatri378@gmail.com",
  phone: { display: "+91 85957 53180", href: "tel:+918595753180" },
  resume: "/Full stack web resume.pdf",
  resumeFileName: "Yash-Khatri-Resume.pdf",
  formEndpoint: "https://formspree.io/f/mvgzqppp",
};

export type SocialKey = "github" | "linkedin" | "x" | "instagram";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/yashkhatri738" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/yash-khatri-434952285/" },
  { key: "x", label: "X (Twitter)", href: "https://x.com/YashK91962" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/yash_khatri07/" },
];

export const heroStats = [
  { value: "20+", label: "Projects built" },
  { value: "8", label: "Live apps" },
  { value: "Full-time", label: "at PrimexMeta" },
  { value: "BCA", label: "Graduate, 2026" },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  title: string;
  year: string;
  featured?: boolean;
  summary: string;
  tags: string[];
  image: StaticImageData;
  accent: string;
  live: ProjectLink;
  extra?: ProjectLink;
  source: string;
};

export const projects: Project[] = [
  {
    title: "Foodiffin",
    year: "2025",
    featured: true,
    summary:
      "Full-stack food ordering and tiffin subscription platform. Customers order meals or subscribe to daily tiffins, and every restaurant runs its menu and orders from its own admin dashboard.",
    tags: ["Next.js", "React", "Admin dashboard", "Subscriptions"],
    image: foodiffinShot,
    accent: "#f97316",
    live: { label: "Live site", href: "https://foodiffin.vercel.app/" },
    extra: { label: "Admin panel", href: "https://foodiffin.vercel.app/admin/dashboard" },
    source: "https://github.com/yashkhatri738/foodiffin",
  },
  {
    title: "HireNest",
    year: "2025",
    featured: true,
    summary:
      "Full-stack job portal with role-based sign-in. Candidates browse listings and apply; recruiters post roles and review every application from their dashboard.",
    tags: ["Next.js", "React", "Role-based auth", "Dashboard"],
    image: hireNestShot,
    accent: "#a78bfa",
    live: { label: "Live site", href: "https://hire-seek-pulse.vercel.app/" },
    source: "https://github.com/yashkhatri738/hire-seek-pulse",
  },
  {
    title: "Crypto Tracker",
    year: "2024",
    summary: "Live cryptocurrency tracker with real-time prices, charts and market data.",
    tags: ["React", "Crypto API", "Charts"],
    image: cryptoShot,
    accent: "#f7931a",
    live: { label: "Live site", href: "https://yash-crypto.netlify.app/" },
    source: "https://github.com/yashkhatri738/Crypto_clone",
  },
  {
    title: "Netflix Clone",
    year: "2024",
    summary: "Netflix interface with a sign-in flow, movie browsing and a responsive player.",
    tags: ["React", "Movie API", "Responsive"],
    image: netflixShot,
    accent: "#e50914",
    live: { label: "Live site", href: "https://nettfflix-clone.netlify.app/" },
    source: "https://github.com/yashkhatri738/Netflix-React/tree/main/netflix_react",
  },
  {
    title: "YouTube Clone",
    year: "2024",
    summary: "YouTube interface with search, a video player and a fully responsive layout.",
    tags: ["React", "YouTube API", "Video player"],
    image: youtubeShot,
    accent: "#ff3b3b",
    live: { label: "Live site", href: "https://yash-khatri-yt.netlify.app/" },
    source: "https://github.com/yashkhatri738/YouTube_Clone/tree/main/YouTube_clone",
  },
  {
    title: "E-Commerce Store",
    year: "2024",
    summary: "Shopping app with product listings, a working cart and a smooth checkout feel.",
    tags: ["React", "Cart", "Responsive"],
    image: storeShot,
    accent: "#10b981",
    live: { label: "Live site", href: "https://yash-e-store.netlify.app/" },
    source: "https://github.com/yashkhatri738/ColorGenreto",
  },
  {
    title: "ColorGenretor",
    year: "2023",
    summary: "Random colour palette generator with live preview and copy to clipboard.",
    tags: ["JavaScript", "CSS", "Clipboard API"],
    image: colorShot,
    accent: "#60a5fa",
    live: { label: "Live site", href: "https://color-genretor.vercel.app/" },
    source: "https://github.com/yashkhatri738/ColorGenretor",
  },
  {
    title: "Food Web",
    year: "2023",
    summary: "Restaurant landing page with a responsive layout and smooth navigation.",
    tags: ["HTML", "CSS", "Landing page"],
    image: foodWebShot,
    accent: "#f59e0b",
    live: { label: "Live site", href: "https://yashkhatri738.github.io/Food_web/" },
    source: "https://github.com/yashkhatri738/Food_web",
  },
];

export const marqueeItems = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Express",
  "Framer Motion",
  "Drizzle ORM",
  "MySQL",
  "Figma",
];
