import styles from "./About.module.css";
import { GraduationIcon, UserIcon } from "../icons/Icons";

const About = () => {
  return (
    <section className={styles.container} id="about" data-reveal>
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <span className={styles.icon}>
              <UserIcon size={28} />
            </span>
            <div className={styles.aboutItemText}>
              <h3>About me</h3>
              <p>
                I&apos;m a software development student with a strong interest in technology and building digital solutions. I enjoy exploring new tools, learning different technologies, and working on projects that allow me to put my knowledge into practice.
                I&apos;m currently developing my skills in software development, exploring different technologies and areas of programming, always looking for new challenges and opportunities to grow.
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <span className={styles.icon}>
              <GraduationIcon size={28} />
            </span>
            <div className={styles.aboutItemText}>
              <h3>Education & Training</h3>
              <p>
                I&apos;m currently pursuing a Higher Vocational Degree in Multiplatform Application Development (DAM) at IOC (Institut Obert de Catalunya).

Throughout my studies, I&apos;ve been developing skills in programming, software development, databases, and web technologies.

I&apos;ve been working with technologies such as Java, JavaScript, TypeScript, Angular, React, HTML, CSS, and SQL, while continuously exploring new tools and improving my development skills.

I&apos;m looking forward to applying what I&apos;ve learned in a professional environment, gaining practical experience, and continuing to grow as a developer.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default About;
