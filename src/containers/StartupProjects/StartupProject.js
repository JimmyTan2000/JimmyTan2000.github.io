import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="projects">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.projectName}
                        className="project-card-image"
                        loading="lazy"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={
                        isDark
                          ? "dark-mode project-card-title"
                          : "project-card-title"
                      }
                    >
                      {project.projectName}
                    </h5>
                    {project.meta && (
                      <p className="project-meta">{project.meta}</p>
                    )}
                    <p
                      className={
                        isDark
                          ? "dark-mode project-card-subtitle"
                          : "project-card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>
                    {project.tags ? (
                      <div className="project-tech">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="project-tech-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link, i) => {
                          return (
                            <a
                              key={i}
                              className="project-tag"
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.name}
                            </a>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
