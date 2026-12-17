import styles from "./Technologies.module.css";
import groups from "../../data/technologies.json";

const getImageUrl = (path) =>
  new URL(`../../assets/${path}`, import.meta.url).href;

const Technologies = () => {
  return (
    <section className="section" id="technologies">
      <header data-reveal>
        <h2 className="section-title">Technologies & methodologies</h2>
        <p className="section-lead">
          The languages, frameworks and tools I&apos;ve been working with
          during my studies and projects.
        </p>
      </header>

      <div className={styles.groups}>
        {groups.map(({ category, items }) => (
          <div key={category} className={styles.group} data-reveal>
            <h3 className={styles.category}>{category}</h3>
            <ul className={styles.grid}>
              {items.map(({ title, imageSrc }) => (
                <li key={title} className={styles.skill}>
                  <span className={styles.skillImgContainer}>
                    <img src={getImageUrl(imageSrc)} alt="" loading="lazy" />
                  </span>
                  <p>{title}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
