import React from "react";
import styles from "./Hero.module.css";
import heroImg from "../../assets/profile.png";

const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Elisabeth</h1>
        <p className={styles.description}>
          Software Development student currently studying Multiplatform Application Development (DAM) at IOC. I'm passionate about technology, software development, and building digital experiences. Always curious, eager to learn, and excited to turn ideas into reality.
        </p>
        <a
          className={styles.contactBtn}
          href="mailto:elisabethremeseiro@gmail.com"
        >
          Contact me
        </a>
      </div>
      <img className={styles.heroImg} src={heroImg} alt="Hero image of me" />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};

export default Hero;
