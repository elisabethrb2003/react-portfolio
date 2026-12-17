import React from "react";
import styles from "./Contact.module.css";
import email from "../../assets/email.png";
import linkedin from "../../assets/linkedin.png";
import github from "../../assets/github.png";

const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={email} alt="email" />
          <a href="mailto:elisabethremeseiro@gmail.com">
            elisabethremeseiro@gmail.com
          </a>
        </li>
        <li className={styles.link}>
          <img src={linkedin} alt="linkedin" />
          <a href="https://www.linkedin.com/in/elisabeth-remeseiro-blanch-704005211/">
            linkedin.com/elisabeth-remeseiro-blanch
          </a>
        </li>
        <li className={styles.link}>
          <img src={github} alt="github" />
          <a href="https://github.com/elisabethrb2003">
            github.com/elisabethrb2003
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default Contact;
