import styles from "./ProjectCard.module.css";
import { ArrowUpRightIcon, GitHubIcon } from "../icons/Icons";

const getImageUrl = (path) =>
  new URL(`../../assets/${path}`, import.meta.url).href;

const ProjectCard = ({
  project: { title, imageSrc, description, skills, source },
  index = 0,
}) => {
  return (
    <article
      className={styles.card}
      data-reveal
      style={{ "--delay": `${index * 100}ms` }}
    >
      <div className={styles.imageWrap}>
        <img
          src={getImageUrl(imageSrc)}
          alt={`Screenshot of ${title}`}
          className={styles.image}
          loading="lazy"
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.tags} aria-label="Technologies used">
          {skills.map((skill) => (
            <li key={skill} className={styles.tag}>
              {skill}
            </li>
          ))}
        </ul>
        {source && (
          <a
            className={styles.link}
            href={source}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={18} />
            Source code
            <ArrowUpRightIcon size={16} className={styles.arrow} />
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
