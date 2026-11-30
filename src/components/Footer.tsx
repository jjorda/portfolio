import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmail } from "@/components/CopyEmail";

export function Footer() {
  const socialLinks = profile.socialLinks.filter((link) => !link.placeholder);

  return (
    <footer className="contact section-shell section-block" id="contacto" aria-labelledby="contact-title">
      <div className="contact__main">
        <p className="eyebrow">05 / Contacto</p>
        <h2 id="contact-title">¿Construimos algo<br />que merezca la pena?</h2>
        <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <CopyEmail email={profile.email} />
      </div>
      <div className="contact__bottom">
        <p>{profile.name}<span> · </span>{profile.location}</p>
        <nav className="contact__socials" aria-label="Redes sociales">
          {socialLinks.map((link) => (
            <a href={link.url} key={link.label} target="_blank" rel="noopener noreferrer">
              {link.label} <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
        </nav>
        <a className="contact__top" href="#inicio">Volver arriba ↑</a>
      </div>
    </footer>
  );
}