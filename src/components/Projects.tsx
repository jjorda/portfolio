import { ArrowUpRight, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <section className="projects section-shell section-block" id="proyectos" aria-labelledby="projects-title">
      <div className="section-heading section-heading--row">
        <div>
          <p className="eyebrow">03 / Trabajo seleccionado</p>
          <h2 id="projects-title">Proyectos</h2>
        </div>
        <p className="section-heading__aside">Una selección de proyectos personales y casos de estudio.</p>
      </div>
      <div className="projects__grid">
        {profile.projects.filter((project) => project.featured).map((project, index) => (
          <article className="project" key={project.name}>
            <div className="project__topline">
              <span className="project__number">0{index + 1}</span>
              <span className="project__status">{project.status}</span>
            </div>
            <div className="project__content">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            {project.technologies.length > 0 && (
              <div className="tag-list" aria-label="Tecnologías">
                {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
              </div>
            )}
            <div className="project__links">
              {project.repositoryUrl && (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                  Código <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Demo <ExternalLink aria-hidden="true" size={14} />
                </a>
              )}
              {!project.repositoryUrl && !project.liveUrl && <span className="project__pending">Enlace pendiente</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}