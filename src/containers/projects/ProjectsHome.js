import React, {useContext, useEffect, useState} from "react";
import Fade from "react-reveal/Fade";
import StyleContext from "../../contexts/StyleContext";
import "./ProjectsHome.scss";

export default function ProjectsHome() {
  const {isDark} = useContext(StyleContext);
  const [projects, setProjects] = useState([]);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetch("/projects.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Projects could not be loaded");
        }
        return response.json();
      })
      .then(setProjects)
      .catch(() => setHasError(true));
  }, []);

  function openProject(url) {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <main className={isDark ? "projects-home projects-home-dark" : "projects-home"}>
      <Fade bottom duration={800} distance="20px">
        <section className="projects-home-intro">
          <p className="projects-home-kicker">Selected work</p>
          <h1>Projects</h1>
          <p>
            A collection of products, experiments, and client work built with
            curiosity and care.
          </p>
        </section>
      </Fade>

      {hasError && <p className="projects-message">We could not load the projects right now.</p>}
      {!hasError && projects.length === 0 && <p className="projects-message">Loading projects...</p>}

      <section className="projects-home-grid" aria-label="Projects">
        {projects.map(project => (
          <Fade bottom duration={700} distance="20px" key={project.id}>
            <article
              className={isDark ? "project-option project-option-dark" : "project-option"}
              onClick={() => openProject(project.url)}
              onKeyDown={event => event.key === "Enter" && openProject(project.url)}
              role="button"
              tabIndex="0"
            >
              <div className="project-option-image">
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : (
                  <span>{project.title.charAt(0)}</span>
                )}
                <span className="project-option-category">{project.category}</span>
              </div>
              <div className="project-option-content">
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <div className="project-option-tags">
                  {project.tags && project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <span className="project-option-link">View project <span aria-hidden="true">&#8599;</span></span>
              </div>
            </article>
          </Fade>
        ))}
      </section>
    </main>
  );
}
