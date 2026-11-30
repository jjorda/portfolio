export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  status: "Próximamente" | "En desarrollo";
  featured: boolean;
  repositoryUrl: string | null;
  liveUrl: string | null;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  placeholder?: boolean;
}

export interface EducationItem {
  institution: string;
  qualification: string;
  period: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  linkedinUrl: string;
  summary: string;
  intro: string;
  socialLinks: SocialLink[];
  certifications: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
}