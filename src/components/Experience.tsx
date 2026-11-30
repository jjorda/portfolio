import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section className="experience section-shell section-block" id="experiencia" aria-labelledby="experience-title">
      <div className="section-heading section-heading--row">
        <div>
          <p className="eyebrow">02 / Trayectoria</p>
          <h2 id="experience-title">Experiencia profesional</h2>
        </div>
        <p className="section-heading__aside">Una carrera construida entre arquitectura, desarrollo y colaboración.</p>
      </div>
      <ol className="timeline">
        {profile.experience.map((item, index) => (
          <li className="timeline__item" key={`${item.company}-${item.period}`}>
            <span className="timeline__marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <article className="timeline__entry">
              <div className="timeline__meta">
                <div>
                  <h3>{item.company}</h3>
                  <p className="timeline__role">{item.role}</p>
                </div>
                <div className="timeline__dates">
                  <span>{item.period}</span>
                  {item.location && <span>{item.location}</span>}
                </div>
              </div>
              <p className="timeline__summary">{item.summary}</p>
              <ul className="timeline__highlights">
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="tag-list" aria-label="Tecnologías">
                {item.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
              </div>
            </article>
            {index === 0 && <span className="timeline__current"><span className="status-dot" /> Actual</span>}
          </li>
        ))}
      </ol>
      <a className="text-link experience__linkedin" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
        Más detalles en LinkedIn <ArrowUpRight aria-hidden="true" size={15} />
      </a>
    </section>
  );
}