import React from "react";
import styles from "./Technologies.module.css";
import skills from "../../data/technologies.json";

const Technologies = () => {
  const getImageUrl = (path) => {
    return new URL(`../../assets/${path}`, import.meta.url).href;
  };

  return (
    <section className={styles.container} id="technologies">
      <h2 className={styles.title}>Technologies and methodologies</h2>
      <div className={styles.skills}>
        {skills.map((skill, id) => {
          return (
            <div className={styles.skill} key={id}>
              <div className={styles.skillImgContainer}>
                <img src={getImageUrl(skill.imageSrc)} alt={skill.title} />
              </div>
              <p>{skill.title}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Technologies;
