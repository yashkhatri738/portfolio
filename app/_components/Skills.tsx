import { skillsByCategory } from "./skillIcons";
import styles from "./Skills.module.css";

const categoryNotes: Record<string, string> = {
  Languages: "The foundations",
  Frontend: "Interfaces people enjoy",
  "Backend & DB": "APIs, auth and data",
  "AI Tools": "How I ship faster",
  "Tools & Design": "Design to deploy",
};

// Bigger groups get the wider cards on the top row.
const order = ["Frontend", "Backend & DB", "Languages", "AI Tools", "Tools & Design"];

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className="section-head">
          <span className="tag">Tech stack</span>
          <h2 id="skills-title" className="title" data-split>
            Tools I use to bring <span className="accent-text">ideas to life.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {order.map((category) => {
            const skills = skillsByCategory[category] ?? [];
            return (
              <article key={category} className={`spotlight ${styles.card}`} data-fade>
                <header className={styles.head}>
                  <div>
                    <h3 className={styles.name}>{category}</h3>
                    <p className={styles.note}>{categoryNotes[category]}</p>
                  </div>
                  <span className={styles.count}>{String(skills.length).padStart(2, "0")}</span>
                </header>
                <ul className={styles.tiles}>
                  {skills.map((skill) => (
                    <li
                      key={skill.name}
                      className={styles.tile}
                      style={{ "--c": skill.color } as React.CSSProperties}
                    >
                      <span className={styles.icon}>{skill.icon}</span>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
