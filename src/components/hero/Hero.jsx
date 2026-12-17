import styles from "./Hero.module.css";
import heroImg from "../../assets/profile.png";
import { EMAIL, GITHUB, LINKEDIN } from "../../data/contact";
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "../icons/Icons";

const Hero = () => {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.blob} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.badge} data-reveal>
            <span className={styles.dot} />
            DAM student · IOC
          </span>
          <h1 className={styles.title} data-reveal style={{ "--delay": "80ms" }}>
            Hi, I&apos;m <span>Elisabeth</span>
          </h1>
          <p className={styles.role} data-reveal style={{ "--delay": "160ms" }}>
            Software Development Student
          </p>
          <p className={styles.description} data-reveal style={{ "--delay": "220ms" }}>
            Passionate about technology and building digital experiences. Always
            curious, eager to learn, and excited to turn ideas into reality.
          </p>
          <div className={styles.actions} data-reveal style={{ "--delay": "280ms" }}>
            <a className="btn btn-primary" href="#projects">
              View projects <ArrowRightIcon size={18} />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact me
            </a>
          </div>
          <div className={styles.socials} data-reveal style={{ "--delay": "340ms" }}>
            <a className="icon-btn" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="icon-btn" href={`mailto:${EMAIL}`} aria-label="Email">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className={styles.photoWrap} data-reveal style={{ "--delay": "150ms" }}>
          <img
            className={styles.photo}
            src={heroImg}
            alt="Portrait of Elisabeth"
            width="380"
            height="380"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
