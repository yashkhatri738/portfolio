import Image from "next/image";
import portrait from "../../public/profile-cutout.png";
import { profile } from "../content";
import LocalTime from "./LocalTime";
import { skillsByCategory } from "./skillIcons";
import styles from "./About.module.css";

const dailyDrivers = ["React.js", "Next.js", "TypeScript", "Node.js", "Supabase", "Tailwind CSS"];
const allSkills = Object.values(skillsByCategory).flat();
const driverSkills = dailyDrivers
  .map((name) => allSkills.find((skill) => skill.name === name))
  .filter((skill) => skill !== undefined);

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head">
          <span className="tag">About me</span>
          <h2 id="about-title" className="title" data-split>
            I build the whole thing, <span className="accent-text">front to back.</span>
          </h2>
        </div>

        <div className={styles.bento}>
          <figure className={`spotlight ${styles.photo}`} data-fade>
            <div className={styles.stage} data-tilt>
              <div className={styles.backdrop} aria-hidden="true">
                <span className={styles.orb} />
                <span className={styles.ring} />
                <span className={styles.monogram}>YK</span>
              </div>
              <Image
                src={portrait}
                alt="Portrait of Yash Khatri in a black suit"
                sizes="(min-width: 1024px) 30vw, 70vw"
                className={styles.photoImg}
                priority
              />
              <figcaption className={styles.photoCaption}>
                <span className={styles.photoName}>{profile.name}</span>
                <span>{profile.role}</span>
              </figcaption>
            </div>
          </figure>

          <article className={`spotlight ${styles.bio}`} data-fade>
            <h3 className={styles.cardTitle}>Hey, I&apos;m Yash 👋</h3>
            <p>
              A full-stack developer at {profile.company} and a BCA graduate (2026). I build
              complete web apps with Next.js, React, Node.js and Supabase, from database design and
              APIs to pixel-perfect, responsive interfaces.
            </p>
            <p>
              I love taking an idea from an empty repo to a live product people actually use, and
              making it feel fast and polished along the way.
            </p>
          </article>

          <article className={`spotlight ${styles.stat}`} data-fade>
            <p className={styles.bigNumber}>
              <span data-count="20" data-suffix="+">
                20+
              </span>
            </p>
            <p className={styles.small}>Projects built, from UI clones to full-stack platforms</p>
          </article>

          <article className={`spotlight ${styles.work}`} data-fade>
            <p className={styles.small}>Currently at</p>
            <p className={styles.company}>{profile.company}</p>
            <p className={styles.role}>
              <span className={styles.liveDot} aria-hidden="true" />
              {profile.role}
            </p>
          </article>

          <article className={`spotlight ${styles.location}`} data-fade>
            <div className={styles.radar} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className={styles.small}>Based in</p>
            <p className={styles.place}>{profile.location}</p>
            <p className={styles.time}>
              <LocalTime /> IST
            </p>
          </article>

          <article className={`spotlight ${styles.edu}`} data-fade>
            <p className={styles.small}>Education</p>
            <p className={styles.bigNumber}>BCA</p>
            <p className={styles.small}>Graduated in 2026</p>
          </article>

          <article className={`spotlight ${styles.stack}`} data-fade>
            <div>
              <h3 className={styles.cardTitle}>Daily drivers</h3>
              <p className={styles.small}>The stack I reach for first.</p>
            </div>
            <ul className={styles.icons}>
              {driverSkills.map((skill) => (
                <li
                  key={skill.name}
                  className={styles.icon}
                  style={{ "--c": skill.color } as React.CSSProperties}
                  title={skill.name}
                >
                  {skill.icon}
                  <span className="visually-hidden">{skill.name}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
