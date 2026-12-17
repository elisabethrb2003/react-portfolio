import styles from "./Projects.module.css";
import projects from "../../data/projects.json";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <section className="section" id="projects">
      <header data-reveal>
        <span className="section-eyebrow">03 · Work</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-lead">
          A selection of things I&apos;ve built while learning.
        </p>
      </header>
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
