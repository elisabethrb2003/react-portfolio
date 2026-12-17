import styles from "./About.module.css";
import { GraduationIcon, UserIcon } from "../icons/Icons";

const ITEMS = [
  {
    icon: UserIcon,
    title: "About me",
    text: "I'm a software development student who loves technology and building digital solutions. I enjoy exploring new tools, learning different technologies and putting what I know into practice through real projects — always looking for new challenges and opportunities to grow.",
  },
  {
    icon: GraduationIcon,
    title: "Education & Training",
    text: "Higher Vocational Degree in Multiplatform Application Development (DAM) at IOC – Institut Obert de Catalunya. I've been building skills in programming, databases and web technologies with Java, JavaScript, TypeScript, Angular, React, HTML, CSS and SQL, and I'm looking forward to applying them in a professional environment.",
  },
];

const About = () => {
  return (
    <section className="section" id="about">
      <header data-reveal>
        <span className="section-eyebrow">01 · About</span>
        <h2 className="section-title">A little about me</h2>
      </header>
      <ul className={styles.grid}>
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={styles.card}
            data-reveal
            style={{ "--delay": `${i * 100}ms` }}
          >
            <span className={styles.icon}>
              <Icon size={24} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
