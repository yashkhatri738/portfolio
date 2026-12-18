import { profile, socials } from "../content";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { ArrowUp, SocialIcon } from "./icons";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.head}>
          <span className="tag">Contact</span>
          <h2 id="contact-title" className={styles.big} data-split>
            Let&apos;s build <span className="accent-text">something great.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.side} data-fade>
            <p className="lead">
              Have a project, a job opening, or just want to say hi? Drop a message and I&apos;ll get
              back to you as soon as I can.
            </p>

            <CopyEmail />

            <dl className={styles.details}>
              <div className={`spotlight ${styles.detail}`}>
                <dt>Phone</dt>
                <dd>
                  <a href={profile.phone.href}>{profile.phone.display}</a>
                </dd>
              </div>
              <div className={`spotlight ${styles.detail}`}>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
            </dl>

            <ul className={styles.socials} aria-label="Social profiles">
              {socials.map((social) => (
                <li key={social.key}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.social}
                    aria-label={`${social.label} (opens in a new tab)`}
                    title={social.label}
                    data-magnetic
                  >
                    <SocialIcon name={social.key} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-fade>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.wordmarkWrap}>
          <p className={styles.wordmark} aria-hidden="true">
            {profile.firstName}
            <span>{profile.lastName}</span>
          </p>
        </div>
        <div className={styles.footerBar}>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js, GSAP and three.js.
          </p>
          <ul className={styles.footerLinks}>
            {socials.map((social) => (
              <li key={social.key}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className={styles.toTop} data-magnetic aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
