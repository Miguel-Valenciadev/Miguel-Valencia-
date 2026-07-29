export const info = {
  email: "miguelangelvalenciacastano@gmail.com",
  github: "https://github.com/1035222",
  linkedin: "https://www.linkedin.com/in/miguel-valencia-5a550041a/",
  about: "Soy estudiante de Ingeniería Informática con interés particular en ingeniería de software: arquitectura limpia, buenas prácticas y el proceso completo de construcción de un producto, desde la base de datos hasta la interfaz. Me muevo cómodo tanto en el desarrollo frontend como backend, y disfruto trabajando con datos — desde modelado en SQL/NoSQL hasta visualización en Power BI."
};

export const projects = [
  {
    name: "NOUSIA",
    description: "Plataforma académica modular full-stack (React + Node.js/Express + MySQL), organizada por roles institucionales: SONAR (estudiante), SAICO (docente) y ZAFIRO (administración/soporte). Autenticación JWT firmada con HMAC SHA-256, hash de contraseñas con crypto.scrypt, validación con Zod y un asistente académico integrado con la API de OpenAI.",
    featured: true,
    github: "https://github.com/1035222",
    link: "https://nousia-frontend.onrender.com/",
    tech: ["React", "Node.js", "Express", "MySQL"]
  },
  {
    name: "Vento",
    description: "Proyecto desplegado en Render, parte del ecosistema de aplicaciones full-stack desarrolladas con React y Node.js.",
    featured: false,
    github: "https://github.com/1035222",
    link: "https://vento-j3zx.onrender.com",
    tech: ["React", "Node.js"]
  },
  {
    name: "Portafolio personal",
    description: "Sitio personal construido con React, Vite y Tailwind CSS v4, con animaciones suaves y una identidad visual moderna para presentar mi perfil profesional.",
    featured: false,
    github: "https://github.com/1035222/Mi-portafolio-",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"]
  }
];

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Vite", "JavaScript", "HTML5", "CSS3"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "CORS", "Nodemon", "dotenv"]
  },
  {
    category: "Bases de datos",
    items: ["MySQL", "MongoDB", "MongoDB Atlas", "SQL"]
  },
  {
    category: "Datos y análisis",
    items: ["Power BI", "Google Colab"]
  },
  {
    category: "Despliegue",
    items: ["Railway", "Render", "GitHub Actions"]
  },
  {
    category: "Herramientas y entornos",
    items: ["VS Code", "Postman", "Git", "Microsoft 365"]
  }
];