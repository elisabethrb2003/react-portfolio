import styles from "./Contact.module.css";
import { EMAIL, GITHUB, LINKEDIN } from "../../data/contact";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../icons/Icons";

const LINKS = [
  { icon: MailIcon, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "elisabeth-remeseiro-blanch",
    href: LINKEDIN,
    external: true,
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "elisabethrb2003",
    href: GITHUB,
    external: true,
  },
];

const Contact = () => {
  return (
    <>
      <section className="section" id="contact">
        <div className={styles.panel} data-reveal>
          <span className="section-eyebrow">04 · Contact</span>
          <h2 className="section-title">Let&apos;s get in touch</h2>
          <p className={`section-lead ${styles.lead}`}>
            Feel free to reach out — I&apos;m always happy to talk about new
            projects, opportunities or anything tech.
          </p>
          <ul className={styles.links}>
            {LINKS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  className={styles.link}
                  href={href}
                  {...(external && { target: "_blank", rel: "noreferrer" })}
                >
                  <span className={styles.icon}>
                    <Icon size={22} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.value}>
                      {/* Allow a line break after "@" on narrow screens */}
                      {value.split("@").map((part, i) =>
                        i === 0 ? part : <span key={i}>@<wbr />{part}</span>
                      )}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <footer className={styles.footer}>
        © {new Date().getFullYear()} Elisabeth Remeseiro · Built with React & Vite
      </footer>
    </>
  );
};

export default Contact;
