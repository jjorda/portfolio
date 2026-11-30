import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function TechStack() {
  return (
    <section className="stack section-shell section-block" id="stack" aria-labelledby="stack-title">
      <div className="section-heading section-heading--row">
        <div>
          <p className="eyebrow">04 / Herramientas</p>
          <h2 id="stack-title">Tecnologías y prácticas</h2>
        </div>
        <p className="section-heading__aside">Herramientas aplicadas en distintos contextos y equipos.</p>
      </div>
      <div className="stack__groups">
        {profile.skillGroups.map((group, index) => (
          <article className="stack__group" key={group.category}>
            <div className="stack__group-heading">
              <span>0{index + 1}</span>
              <h3>{group.category}</h3>
              <ArrowUpRight aria-hidden="true" size={16} />
            </div>
            <ul className="tag-list">
              {group.skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}