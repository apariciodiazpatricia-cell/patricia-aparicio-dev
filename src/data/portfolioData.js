export const portfolioData = {
  profile: {
    fullName: "Patricia Aparicio Díaz",
    displayName: "Patri Aparicio",
    title: "Full Stack Developer con IA",
    tagline: "Full Stack Developer con IA especializada en frontend y backend (React, Next.js, Node.js, Python) y productos web potenciados con inteligencia artificial. Construyo interfaces modernas, APIs robustas y experiencias digitales con foco en calidad y producto.",
    location: "Sevilla, España",
    phone: "627 50 52 39",
    email: "apariciodiazpatricia@gmail.com",
    availability: "Disponible de forma inmediata para proyectos y puestos Full Stack (remoto / híbrido)",
    socialLinks: {
      github: "https://github.com/apariciodiazpatricia-cell",
      linkedin: "https://linkedin.com/in/patriciaapariciodiaz",
      vercel: "https://vercel.com/apariciodiazpatricia-cells-projects",
      email: "mailto:apariciodiazpatricia@gmail.com"
    },
    bio: [
      "Full Stack Developer con IA con experiencia construyendo aplicaciones web end-to-end: desde interfaces en React/Next.js y Tailwind CSS hasta APIs y lógica de servidor con Node.js, Python y FastAPI.",
      "Integro soluciones de inteligencia artificial (Google Gemini, flujos conversacionales y automatización) en productos reales, con atención al diseño, la calidad del código y la experiencia de usuario.",
      "Aporta una valiosa trayectoria previa en coordinación de equipos, gestión operativa y atención al cliente, destacando por su cercanía, rigor y resolución ágil de problemas."
    ],
    stats: [
      { label: "Proyectos Clave", value: "6+" },
      { label: "Formación Intensiva", value: "+600 h" },
      { label: "Especialidad", value: "Full Stack + IA" },
      { label: "Enfoque", value: "Producto & IA" }
    ]
  },

  defaultCvText: `
PATRICIA APARICIO DÍAZ (Patri Aparicio)
Sevilla, España | (+34) 627 50 52 39 | apariciodiazpatricia@gmail.com
LinkedIn: https://linkedin.com/in/patriciaapariciodiaz | GitHub: https://github.com/apariciodiazpatricia-cell

Perfil profesional:
Desarrolladora Web Full Stack Junior especializada en JavaScript, React, HTML5, CSS, Python y APIs REST.
Tras más de 20 años trabajando con personas, aporta orientación al usuario, escucha activa y capacidad para detectar necesidades.
Competencias en resolución de problemas, comunicación, adaptación, organización y trabajo en equipo.

Experiencia Profesional:
- Desarrolladora Frontend (Septiembre 2026 - Actualidad) · Digital Web Works · Sevilla
  · Desarrollo de aplicaciones web con React, JavaScript, HTML5 y CSS3.
  · Creación de interfaces responsive y componentes reutilizables.
  · Desarrollo de soluciones digitales adaptadas a necesidades de negocio.
  · Gestión de versiones con Git/GitHub y mantenimiento de aplicaciones web.

Formación:
- Bootcamp de Desarrollo Web Fullstack e Inteligencia Artificial (600 horas) · Factoría F5 · 06/2026–12/2026 (Remoto)
  · Desarrollo Full Stack con React, Node.js, Python, SQL y PostgreSQL.
  · Diseño de interfaces responsive e integración de APIs REST.
  · Testing, Git/GitHub y trabajo colaborativo en entornos Agile/Scrum.
  · Uso de Figma e Inteligencia Artificial aplicada al desarrollo web.

Proyectos (CV):
- WORLD CUP 2026 | React · JavaScript · REST APIs · CSS3 · Figma
- HABITATCODE INMOBILIARIA | React · JavaScript · Tailwind CSS · Figma · Stitch
- VALHALLA DEL CHATARRERO | React · JavaScript · OpenWeather API · REST APIs · Figma · Stitch

Competencias Técnicas:
React · JavaScript · HTML5 · CSS · Tailwind CSS · Python · Vite · React Router · Vitest · QA Testing · Figma · Git/GitHub · Vercel · Postman · Node.js · Express · PostgreSQL/SQL · REST APIs.
Metodologías: Agile · Scrum · Kanban · Git Flow

Idiomas: Español (nativo), Inglés (básico).
Disponibilidad: Jornada completa y/o parcial · Presencial, híbrido o remoto · Incorporación inmediata.
  `.trim(),

  skills: {
    frontend: [
      { name: "React 19 / 18", level: 90, category: "Core" },
      { name: "JavaScript (ES6+) / TypeScript", level: 88, category: "Core" },
      { name: "Next.js (App Router)", level: 82, category: "Framework" },
      { name: "Tailwind CSS & Modern CSS", level: 95, category: "Styling" },
      { name: "HTML5 & Responsive Design", level: 95, category: "UX/UI" }
    ],
    designAndTools: [
      { name: "Figma (UI/UX & Prototyping)", level: 92, category: "Design" },
      { name: "Stitch (Generative UI)", level: 88, category: "Prototyping" },
      { name: "Design Systems & Tokens", level: 85, category: "UX/UI" },
      { name: "Wireframing & User Flows", level: 86, category: "UX" },
      { name: "Git & GitHub Workflow", level: 88, category: "DevOps" }
    ],
    backendAndAi: [
      { name: "Node.js & Express (REST APIs)", level: 82, category: "Backend" },
      { name: "Python & FastAPI", level: 80, category: "Backend" },
      { name: "PostgreSQL / SQL / SQLAlchemy", level: 80, category: "Database" },
      { name: "JWT Auth & Seguridad API", level: 78, category: "Backend" },
      { name: "Google Gemini 2.5 Flash API", level: 88, category: "AI & LLM" }
    ],
    testing: [
      { name: "Vitest (Unit Testing)", level: 88, category: "Testing" },
      { name: "React Testing Library", level: 85, category: "Testing" },
      { name: "Pytest (Backend)", level: 75, category: "Testing" },
      { name: "Test Assertions & Mocks", level: 84, category: "Quality" },
      { name: "Clean Code & QA Standards", level: 86, category: "Quality" }
    ],
    softSkills: [
      "Desarrollo Full Stack & IA",
      "APIs REST & Modelado de Datos",
      "Testing & Calidad de Código",
      "Prototipado Figma & Stitch",
      "Resolución Ágil de Problemas",
      "Comunicación & Trabajo en Equipo"
    ]
  },

  projects: [
    {
      id: "pluxee-employee-benefits",
      title: "PLUXEE EMPLOYEE BENEFITS",
      subtitle: "Proyecto pedagógico full stack en entorno laboral real (colaboración con Pluxee)",
      description: "Proyecto pedagógico final desarrollado en equipo (Factoría F5) en colaboración con Pluxee, a partir de un briefing de cliente y dinámicas de trabajo propias de un entorno profesional real. Aplicación web full stack para la gestión de beneficios de empleados con frontend en React 19 + Vite y backend en Python/FastAPI con PostgreSQL (Neon), SQLAlchemy y autenticación JWT. Incluye roles ADMIN/EMPLOYEE, presupuestos, asignaciones, registro y aprobación de gastos con justificante, auditoría y dashboard con exportación CSV.",
      tags: ["React 19", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "JWT Auth", "REST API"],
      highlight: "Proyecto pedagógico en entorno laboral real: React + FastAPI + PostgreSQL (equipo + briefing cliente)",
      github: "https://github.com/apariciodiazpatricia-cell/pluxee-employee-benefits",
      demo: "https://pluxee-employee-benefits.vercel.app/",
      image: "/assets/pluxee-benefits-demo.png",
      badge: "Full Stack · Entorno real",
      color: "from-cyan-500 to-emerald-600"
    },
    {
      id: "sintaxis-y-compas",
      title: "SINTAXIS & COMPÁS",
      subtitle: "Plataforma podcast tech con Next.js 16, TypeScript y reproductor de audio nativo",
      description: "Plataforma web de podcast sobre desarrollo y creatividad construida con Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. Incluye reproductor de audio HTML5 nativo con ecualizador animado, control de velocidad, autodetección de formato, catálogo con búsqueda/filtros y rutas completas. Contenido tipado y arquitectura orientada a componentes.",
      tags: ["Next.js 16", "TypeScript", "React 19", "Tailwind CSS 4", "Turbopack", "Audio API"],
      highlight: "Next.js App Router + TypeScript + reproductor de audio nativo sin librerías",
      github: "https://github.com/apariciodiazpatricia-cell/Sintaxis-y-Compas",
      demo: "https://sintaxis-y-compas.vercel.app/",
      image: "/assets/sintaxis-y-compas-demo.png",
      badge: "Next.js · TypeScript",
      color: "from-fuchsia-500 to-cyan-500"
    },
    {
      id: "world-cup-2026",
      title: "WORLD CUP 2026",
      subtitle: "App deportiva en tiempo real con estadísticas y calendario dinámico",
      description: "Aplicación completa desarrollada en React para la Copa Mundial 2026. Integra consumo de APIs deportivas, estadísticas dinámicas, filtros en tiempo real, navegación con React Router y arquitectura de componentes reutilizables y escalables.",
      tags: ["React", "Vite", "Sports APIs", "React Router", "Tailwind CSS", "Dynamic Stats"],
      highlight: "Consumo de APIs deportivas y estadísticas dinámicas",
      github: "https://github.com/apariciodiazpatricia-cell/worldCup2026",
      demo: "https://world-cup2026-sigma-weld.vercel.app/",
      badge: "Deportes & Data",
      color: "from-emerald-500 to-green-600"
    },
    {
      id: "habitatcode",
      title: "HABITATCODE",
      subtitle: "Plataforma inmobiliaria moderna para estudiantes",
      description: "Plataforma de búsqueda y gestión de alojamientos estudiantiles construida en React basada en sistemas de diseño en Figma. Experiencia 100% responsive, filtros avanzados de ubicación y precios, y micro-interacciones fluidas.",
      tags: ["React", "Figma Design", "Responsive Design", "Modern UI", "Filters"],
      highlight: "Diseño fiel a Figma con alta fidelidad y UX adaptativa",
      github: "https://github.com/apariciodiazpatricia-cell/inmobiliaria",
      demo: "https://inmobiliaria-kappa-lake.vercel.app/",
      video: "/assets/inmobiliaria-demo-Bv8omhny.mp4",
      badge: "Inmobiliaria & UX",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "valhalla-chatarrero",
      title: "VALHALLA DEL CHATARRERO",
      subtitle: "E-commerce inmersivo con temática post-apocalíptica",
      description: "Interfaz de comercio electrónico con estética cyber-punk/post-apocalíptica. Incluye componentes React avanzados, catálogo interactivo con filtros, carrito de compra reactivo, integración meteorológica en tiempo real y efectos visuales vanguardistas.",
      tags: ["React", "E-Commerce", "OpenWeather API", "Audio/Video FX", "State Management"],
      highlight: "Integración meteorológica en tiempo real y UI inmersiva",
      github: "https://github.com/apariciodiazpatricia-cell/valhalla-del-chatarrero",
      demo: "https://valhalla-del-chatarrero.vercel.app/",
      video: "/assets/valhalla-demo-CyQQvO7S.mp4",
      badge: "E-Commerce & Clima",
      color: "from-orange-600 to-red-600"
    },
    {
      id: "buhardilla-retro",
      title: "LA BUHARDILLA RETRO",
      subtitle: "E-commerce vintage (60s, 70s, 80s) con API propia CRUD y Meteo API",
      description: "Plataforma de comercio electrónico interactiva con temática retro y catálogo de artículos icónicos de los años 60, 70 y 80. Desarrollada en React, consume una API propia para operaciones CRUD completas (crear, leer, actualizar y eliminar artículos y gestión de usuarios), junto a la integración en directo de la API meteorológica para adaptar el ambiente visual en tiempo real.",
      tags: ["React", "Custom API (CRUD)", "Gestión Usuarios", "Meteo API", "Vintage UI", "Tailwind CSS"],
      highlight: "API propia con CRUD completo de artículos/usuarios + Meteo API en vivo",
      github: "https://github.com/apariciodiazpatricia-cell/la-buhardilla-retro",
      demo: "https://la-buhardilla-retro.vercel.app/",
      video: "/assets/buhardilla-demo-CgHES6-H.mp4",
      badge: "CRUD API & Retro E-Commerce",
      color: "from-lime-500 to-emerald-600"
    }
  ],

  suggestedQuestions: [
    "¿Quién es Patri?",
    "Stack tecnológico",
    "Proyectos destacados",
    "Experiencia con IA",
    "Backend y APIs",
    "Experiencia laboral",
    "¿Disponible para trabajar?",
    "Contacto directo"
  ]
};
