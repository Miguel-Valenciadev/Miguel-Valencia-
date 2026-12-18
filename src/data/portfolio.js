export const info = {
  email: "miguelangelvalenciacastano@gmail.com",
  github: "https://github.com/Miguel-Valenciadev",
  linkedin: "https://www.linkedin.com/in/miguel-valencia-5a550041a/",
  about: "Soy estudiante de Ingeniería Informática con interés en la ingeniería de software, la arquitectura limpia, las buenas prácticas y el aseguramiento de la calidad. Trabajo tanto en frontend como en backend, y disfruto trabajando con datos, desde el modelado SQL/NoSQL hasta su visualización en Power BI."
};

export const projects = [
  {
    name: "CyberScore",
    description: "Actualmente desarrollo este software de seguridad para que pequeñas y medianas empresas, incluso sin un experto en ciberseguridad, puedan evaluar la postura básica de su sitio web mediante un escaneo pasivo de URL.",
    featured: true,
    links: [
      { label: "Frontend", url: "https://github.com/Miguel-Valenciadev/cyberscore-frontend_test" },
      { label: "Backend", url: "https://github.com/Miguel-Valenciadev/cyberscore-pyme-backend_test" }
    ],
    tech: ["Seguridad web", "React", "Node.js"]
  },
  {
    name: "StayGuard",
    description: "Software diseñado para integrarse con un dispositivo IoT de monitoreo de ruido y ayudar a supervisar los niveles de ruido en alojamientos tipo Airbnb.",
    featured: true,
    links: [
      { label: "Frontend", url: "https://github.com/Miguel-Valenciadev/stayguard" },
      { label: "Backend", url: "https://github.com/Miguel-Valenciadev/backend-Stayguard" }
    ],
    tech: ["IoT", "Monitoreo de ruido", "Alojamientos"]
  },
  {
    name: "Red de Trabajo",
    description: "Aplicación móvil que conecta a personas que ofrecen servicios con quienes los necesitan en la ciudad, facilitando el encuentro entre oferta y demanda.",
    featured: true,
    links: [
      { label: "App / Frontend", url: "https://github.com/Miguel-Valenciadev/red-de-trabajo" },
      { label: "API / Backend", url: "https://github.com/Miguel-Valenciadev/red-de-trabajo-api" }
    ],
    tech: ["Aplicación móvil", "API", "Servicios"]
  },
  {
    name: "Vento",
    description: "Proyecto desplegado en Render.",
    featured: false,
    links: [
      { label: "Ver sitio", url: "https://vento-j3zx.onrender.com" }
    ],
    tech: ["Render"]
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
    category: "Calidad de software y pruebas (QA)",
    items: ["TDD", "SonarQube", "IntelliJ IDEA", "Serenity BDD", "Cucumber", "Gherkin"],
    description: "Desarrollo guiado por pruebas y análisis estático de código. Automatización de escenarios de aceptación con Serenity BDD, Cucumber y Gherkin."
  },
  {
    category: "Datos y análisis",
    items: ["Power BI", "Google Colab"]
  },
  {
    category: "Despliegue",
    items: ["Railway", "Render", "GitHub Actions", "Netlify"]
  },
  {
    category: "Herramientas y entornos",
    items: ["VS Code", "Postman", "Git", "Microsoft 365"]
  }
];
