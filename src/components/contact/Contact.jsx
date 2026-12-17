import styles from "./Contact.module.css";
import { EMAIL, GITHUB, LINKEDIN } from "../../data/contact";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../icons/Icons";

const LINKS = [
  { icon: MailIcon, value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: LinkedInIcon,
    value: "linkedin.com/elisabeth-remeseiro-blanch",
    href: LINKEDIN,
    external: true,
  },
  {
    icon: GitHubIcon,
    value: "github.com/elisabethrb2003",
    href: GITHUB,
    external: true,
  },
];

const Contact = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner} data-reveal>
        <div className={styles.text}>
          <h2>Contact</h2>
          <p>Feel free to reach out!</p>
        </div>
        <ul className={styles.links}>
          {LINKS.map(({ icon: Icon, value, href, external }) => (
            <li key={href}>
              <a
                className={styles.link}
                href={href}
                {...(external && { target: "_blank", rel: "noreferrer" })}
              >
                <span className={styles.icon}>
                  <Icon size={22} />
                </span>
                <span className={styles.value}>{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.copy}>
        © {new Date().getFullYear()} Elisabeth Remeseiro · Built with React & Vite
      </p>
    </footer>
  );
};

export default Contact;
