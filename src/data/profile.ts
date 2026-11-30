import type { Profile } from "@/types/profile";

export const profile: Profile = {
  name: "Juan Jordá Montejano",
  role: "Senior Developer",
  location: "Valencia, España",
  email: "jjordamontejano@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/juanjordamontejano",
  summary:
    "Desarrollador senior especializado en backend, arquitecturas escalables y microservicios. Experiencia end-to-end con Java, Node.js, React y desarrollo móvil.",
  intro:
    "Desde 2011 desarrollo software para equipos y productos de distintos sectores. Mi recorrido combina backend Java, diseño de servicios y arquitectura con experiencia en frontend y aplicaciones móviles.",
  socialLinks: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/juanjordamontejano",
    },
    {
      label: "Credly",
      url: "https://www.credly.com/users/juan-jorda-montejano",
    },
    {
      label: "GitHub",
      url: "https://github.com/TU_USUARIO",
      placeholder: true,
    },
  ],
  certifications: [
    "Microsoft Certified: Azure Fundamentals",
    "Professional Scrum Master I (PSM I)",
  ],
  experience: [
    {
      company: "MindDen",
      role: "Senior Developer",
      period: "Octubre de 2021 – Actualidad",
      location: "Valencia",
      summary:
        "Desarrollo senior con foco en backend, arquitectura escalable y soluciones end-to-end.",
      highlights: [
        "Diseño de arquitecturas escalables y microservicios con Java, Spring Boot y Node.js.",
        "Desarrollo frontend con React y aplicaciones móviles con React Native y Android nativo.",
      ],
      technologies: ["Java", "Spring Boot", "Node.js", "React", "React Native", "Android"],
    },
    {
      company: "Capgemini",
      role: "Senior Developer",
      period: "Noviembre de 2019 – Octubre de 2021",
      location: "Valencia",
      summary:
        "Desarrollo de frameworks y aplicaciones internas para Mercadona dentro del departamento de arquitectura.",
      highlights: [
        "Participación en un equipo de arquitectura para construir frameworks de aplicaciones internas.",
        "Trabajo con integración de servicios y sistemas corporativos.",
      ],
      technologies: ["Java", "JMS", "REST", "Web Services", "WebLogic", "OAuth", "LDAP"],
    },
    {
      company: "everis",
      role: "Team Leader",
      period: "Agosto de 2015 – Noviembre de 2019",
      location: "Valencia",
      summary:
        "Proyecto de migración y adaptación de sistemas bancarios de Banc Sabadell para TSB.",
      highlights: [
        "Responsable de la arquitectura propietaria de aplicaciones para el terminal financiero del banco.",
        "Coordinación de un equipo pequeño durante el desarrollo.",
      ],
      technologies: ["Java", "Spring Boot", "Microservicios", "Backend"],
    },
    {
      company: "Seekle",
      role: "Senior J2EE Developer",
      period: "Octubre de 2014 – Agosto de 2015",
      location: "Madrid",
      summary:
        "Desarrollo de servicios REST desde el análisis hasta producción y mantenimiento en equipos ágiles.",
      highlights: [
        "Construcción y mantenimiento de servicios web REST en un equipo multidisciplinar con Scrum.",
        "Aplicación de TDD e integración continua durante el ciclo de desarrollo.",
      ],
      technologies: [
        "Java",
        "Apache CXF",
        "Spring WS",
        "Jenkins",
        "SonarQube",
        "Spring Roo",
        "Hibernate",
        "Oracle",
        "MySQL",
        "Git",
      ],
    },
    {
      company: "Freelance",
      role: "Senior Developer Freelance",
      period: "Agosto de 2014 – Agosto de 2015",
      summary: "Desarrollo de proyectos backend para distintos clientes.",
      highlights: ["Implementación de soluciones backend y servicios web."],
      technologies: ["Java", "Web Services", "Spring"],
    },
    {
      company: "GOWEX Mobile – ideup",
      role: "Senior J2EE Developer",
      period: "Agosto de 2013 – Agosto de 2014",
      location: "Madrid",
      summary:
        "Desarrollo de servicios REST, desde el análisis y la implantación hasta el mantenimiento.",
      highlights: [
        "Trabajo en un equipo multidisciplinar con metodologías ágiles Scrum.",
        "Desarrollo rápido de aplicaciones y prácticas de integración continua y TDD.",
      ],
      technologies: [
        "Java",
        "Apache CXF",
        "Spring WS",
        "Spring Roo",
        "Jenkins",
        "SonarQube",
        "Oracle",
        "MySQL",
        "Hibernate",
      ],
    },
    {
      company: "Ciber",
      role: "J2EE Developer",
      period: "Febrero de 2013 – Agosto de 2013",
      summary: "Desarrollo de servicios REST para un cliente español en un equipo Scrum.",
      highlights: ["Desarrollo de aplicaciones y servicios web en un equipo multidisciplinar."],
      technologies: ["Spring WS", "Struts 2", "JSP", "JavaScript", "jQuery", "Hibernate", "Oracle", "MySQL"],
    },
    {
      company: "ADESIS Netlife",
      role: "Programador Java",
      period: "Agosto de 2012 – Febrero de 2013",
      location: "Manoteras",
      summary:
        "Desarrollo frontend para la web de clientes de un banco internacional y resolución de incidencias.",
      highlights: ["Implementación de flujos web con Spring Web Flow."],
      technologies: ["Java", "Spring Web Flow"],
    },
    {
      company: "Indra",
      role: "Programador Java",
      period: "Mayo de 2012 – Julio de 2012",
      location: "Alcobendas, Madrid",
      summary:
        "Desarrollo backend para una plataforma web bancaria con herramientas de gestión financiera.",
      highlights: [
        "Implementación de lógica de negocio, DAOs, DTOs y controladores con Spring MVC.",
        "Desarrollo de servicios REST con JSON y acceso a Oracle mediante Hibernate y JPA.",
      ],
      technologies: ["Java", "Spring MVC", "REST", "JSON", "Hibernate", "JPA", "Oracle"],
    },
    {
      company: "TCP Sistemas e Ingeniería",
      role: "Programador Java",
      period: "Noviembre de 2011 – Mayo de 2012",
      location: "Madrid",
      summary:
        "Desarrollo web para un proyecto de gestión de datos y usuarios de Ericsson y Telefónica.",
      highlights: [
        "Desarrollo con Java, XML y XForms siguiendo el patrón MVC.",
        "Creación de procesos almacenados en Oracle PL/SQL y trabajo con servidores Unix.",
      ],
      technologies: ["Java", "XML", "XForms", "MVC", "Oracle PL/SQL", "Unix"],
    },
    {
      company: "everis",
      role: "Becario Programador",
      period: "Abril de 2011 – Junio de 2011",
      location: "Comunidad Valenciana",
      summary:
        "Desarrollo web para una plataforma de gestión de becas y ayudas de la Universitat Politècnica de València.",
      highlights: [
        "Desarrollo de flujos, servicios y acceso a datos con resolución de incidencias.",
        "Trabajo con Oracle, Hibernate y JPA.",
      ],
      technologies: ["Spring Web Flow", "PrimeFaces", "Oracle", "Hibernate", "JPA"],
    },
  ],
  projects: [
    {
      name: "Proyecto destacado 01",
      description: "Añade aquí una descripción breve de un proyecto propio.",
      technologies: [],
      status: "Próximamente",
      featured: true,
      repositoryUrl: null,
      liveUrl: null,
    },
    {
      name: "Proyecto destacado 02",
      description: "Resume el problema, tu aportación y el resultado del proyecto.",
      technologies: [],
      status: "Próximamente",
      featured: true,
      repositoryUrl: null,
      liveUrl: null,
    },
    {
      name: "Proyecto destacado 03",
      description: "Sustituye esta tarjeta por una aplicación o caso de estudio.",
      technologies: [],
      status: "Próximamente",
      featured: true,
      repositoryUrl: null,
      liveUrl: null,
    },
  ],
  skillGroups: [
    {
      category: "Backend",
      skills: ["Java", "Spring", "Spring Boot", "Node.js", "Microservicios", "REST", "JMS"],
    },
    {
      category: "Frontend y móvil",
      skills: ["React", "React Native", "Android nativo", "JavaScript", "JSP"],
    },
    {
      category: "Cloud y DevOps",
      skills: ["Microsoft Azure", "Jenkins", "SonarQube", "Integración continua"],
    },
    {
      category: "Datos",
      skills: ["Oracle", "MySQL", "Hibernate", "JPA", "Oracle PL/SQL"],
    },
    {
      category: "Herramientas y prácticas",
      skills: ["Git", "Eclipse", "TDD", "Scrum", "OAuth", "LDAP", "WebLogic"],
    },
  ],
  education: [
    {
      institution: "IES Conselleria Valencia",
      qualification: "Técnico Superior en Desarrollo de Aplicaciones Informáticas, Java",
      period: "2009 – 2011",
    },
    {
      institution: "Colegio Esclavas de María",
      qualification: "Técnico en Explotación de Sistemas Informáticos",
      period: "2007 – 2009",
    },
  ],
};