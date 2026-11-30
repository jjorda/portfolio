import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export function Hero() {
  const backendSkills = profile.skillGroups.find((group) => group.category === "Backend");
  const frontendSkills = profile.skillGroups.find(
    (group) => group.category === "Frontend y móvil",
  );
  const nameParts = profile.name.split(" ");

  return (
    <section className="hero section-shell" id="inicio" aria-labelledby="hero-title">
      <div className="hero__content">
        <p className="eyebrow"><span className="status-dot" /> {profile.role} · {profile.location}</p>
        <h1 id="hero-title">
          {nameParts.slice(0, 2).join(" ")}<br />
          {nameParts.slice(2).join(" ")}<span className="hero__period">.</span>
        </h1>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#contacto">
            Hablemos <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <a className="button button--quiet" href="#proyectos">
            Ver proyectos <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>
        <a className="hero__scroll" href="#sobre-mi">
          <span>Desplazar para explorar</span>
          <span className="hero__scroll-line" />
        </a>
      </div>

      <aside className="hero__panel" aria-label="Áreas de especialidad">
        <div className="hero__panel-top">
          <span className="eyebrow">Áreas de especialidad</span>
          <span className="hero__panel-index">01 — 03</span>
        </div>
        <div className="hero__specialty">
          <span className="hero__specialty-number">01</span>
          <div>
            <h2>{backendSkills?.category}</h2>
            <p>{backendSkills?.skills.slice(0, 4).join(" · ")}</p>
          </div>
          <ArrowUpRight aria-hidden="true" size={17} />
        </div>
        <div className="hero__specialty">
          <span className="hero__specialty-number">02</span>
          <div>
            <h2>{frontendSkills?.category}</h2>
            <p>{frontendSkills?.skills.slice(0, 3).join(" · ")}</p>
          </div>
          <ArrowUpRight aria-hidden="true" size={17} />
        </div>
        <div className="hero__panel-bottom">
          <MapPin aria-hidden="true" size={15} />
          <span>{profile.location}</span>
          <span className="hero__panel-rule" />
          <span>Desarrollo de producto</span>
        </div>
      </aside>
      <div className="hero__coordinates" aria-hidden="true">39°28&apos; N&nbsp; 0°22&apos; W</div>
    </section>
  );
}