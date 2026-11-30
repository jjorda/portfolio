import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const sections = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
];

export function Navbar() {
  const linkedin = profile.socialLinks.find((link) => link.label === "LinkedIn");

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href="#inicio" aria-label={`${profile.name}, inicio`}>
          <span className="navbar__mark">J.</span>
          <span>{profile.name}</span>
        </a>
        <nav className="navbar__links" aria-label="Navegación principal">
          {sections.map((section) => (
            <a key={section.href} href={section.href}>
              {section.label}
            </a>
          ))}
          <a href="#contacto">Contacto</a>
        </nav>
        {linkedin && (
          <a
            className="navbar__social"
            href={linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        )}
      </div>
    </header>
  );
}