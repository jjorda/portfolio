import { ArrowUpRight, GraduationCap, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";

export function About() {
  const credly = profile.socialLinks.find((link) => link.label === "Credly");

  return (
    <section className="about section-shell section-block" id="sobre-mi" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">01 / Perfil</p>
        <h2 id="about-title">Ingeniería con mirada de producto.</h2>
      </div>
      <div className="about__body">
        <p className="about__intro">{profile.intro}</p>
        <div className="about__details">
          <div className="about__detail">
            <div className="about__detail-title">
              <ShieldCheck aria-hidden="true" size={17} />
              <h3>Certificaciones</h3>
            </div>
            <ul>
              {profile.certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
            {credly && (
              <a className="text-link" href={credly.url} target="_blank" rel="noopener noreferrer">
                Ver insignias <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
          </div>
          <div className="about__detail">
            <div className="about__detail-title">
              <GraduationCap aria-hidden="true" size={18} />
              <h3>Formación</h3>
            </div>
            <ul className="education-list">
              {profile.education.map((item) => (
                <li key={item.institution}>
                  <strong>{item.institution}</strong>
                  <span>{item.qualification}</span>
                  <small>{item.period}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}