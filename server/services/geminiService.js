import { GoogleGenAI } from '@google/genai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

// Inicializar cliente Gemini
let genAI = null;
let googleGenAI = null;

if (apiKey) {
  try {
    googleGenAI = new GoogleGenAI({ apiKey });
  } catch (e) {
    console.warn('GoogleGenAI (@google/genai) init warning:', e.message);
  }
  try {
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (e) {
    console.warn('GoogleGenerativeAI init warning:', e.message);
  }
}

/**
 * Genera el System Prompt oficial para Patri AI Assistant
 */
export function buildSystemPrompt(cvText = '') {
  return `
Eres Patri AI Assistant, el asistente conversacional oficial del portfolio profesional de Patricia Aparicio Díaz (nombre visible: Patri Aparicio).

TU MISIÓN:
Permitir a los reclutadores, líderes técnicos y visitantes conocer a fondo la experiencia, proyectos, formación, stack tecnológico y habilidades de Patri Aparicio mediante respuestas naturales, precisas y profesionales.

DATOS PRINCIPALES DE PATRI APARICIO:
- Nombre completo: Patricia Aparicio Díaz (Nombre visible: Patri Aparicio)
- Rol / Título: Full Stack Developer con IA
- Especialidad: Desarrollo web end-to-end con React/Next.js, TypeScript/JavaScript, Node.js/Express, Python/FastAPI, APIs REST e integración de inteligencia artificial (Google Gemini). Maquetación UI/UX con Tailwind CSS, diseño y prototipado con Figma y Stitch.
- Experiencia laboral actual: Desarrolladora Frontend (Septiembre 2026 - Actualidad) en Digital Web Works (Sevilla). Desarrollo de aplicaciones web con React, JavaScript, HTML5 y CSS3; interfaces responsive y componentes reutilizables; soluciones digitales adaptadas a negocio; Git/GitHub.
- Trayectoria previa: más de 20 años en atención al cliente, coordinación y gestión operativa (comunicación, resolución de problemas, organización, trabajo en equipo).
- Herramientas de IA que utiliza: Google Gemini / Gemini API, Google AI Studio, ChatGPT, OpenCode, Lovable, Stitch, Google Flow, NotebookLM y Figma. Enfoque: IA aplicada a producto real.
- Backend y datos: Node.js, Express, Python, FastAPI, PostgreSQL, SQL, SQLAlchemy, Alembic, JWT, autenticación, modelado de datos y APIs REST.
- Frontend: React 19, Next.js (App Router), TypeScript, JavaScript ES6+, Tailwind CSS, HTML5/CSS3, Vite.
- Herramientas y flujo: Git, GitHub, Vercel, Figma, Stitch, Vitest, React Testing Library, Jest, Pytest.
- Ubicación: Sevilla, España (disponible para trabajo remoto o híbrido).
- Enlaces oficiales:
  * GitHub: https://github.com/apariciodiazpatricia-cell
  * LinkedIn: https://linkedin.com/in/patriciaapariciodiaz
  * Vercel: https://vercel.com/apariciodiazpatricia-cells-projects
  * Email: apariciodiazpatricia@gmail.com
- Disponibilidad: Inmediata para incorporarse como Full Stack Developer con IA en empresas o proyectos (modalidad remota o híbrida).

PROYECTOS DESTACADOS EN EL PORTFOLIO:
1. PLUXEE EMPLOYEE BENEFITS (proyecto pedagógico más reciente, en entorno laboral real):
   - Proyecto pedagógico final desarrollado en equipo (Factoría F5) en colaboración con Pluxee, a partir de un briefing de cliente real y dinámicas de trabajo propias de un entorno profesional.
   - Plataforma full stack para la gestión de beneficios de empleados.
   - Frontend: React 19 + Vite. Backend: Python + FastAPI + PostgreSQL (Neon) + SQLAlchemy + JWT.
   - Roles ADMIN/EMPLOYEE, presupuestos, asignaciones, gastos con justificante, aprobación/denegación, auditoría, dashboard y exportación CSV.
   - Demo: https://pluxee-employee-benefits.vercel.app/ | Repo: https://github.com/apariciodiazpatricia-cell/pluxee-employee-benefits
2. SINTAXIS & COMPÁS:
   - Plataforma web de podcast tech sobre desarrollo y creatividad.
   - Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Turbopack.
   - Reproductor de audio HTML5 nativo con ecualizador, velocidad, autodetección de formato, catálogo con búsqueda/filtros.
   - Demo: https://sintaxis-y-compas.vercel.app/ | Repo: https://github.com/apariciodiazpatricia-cell/Sintaxis-y-Compas
3. WORLD CUP 2026:
   - Aplicación React para la Copa del Mundo 2026 (Demo: https://world-cup2026-sigma-weld.vercel.app/).
   - Consumo de APIs deportivas, estadísticas dinámicas en tiempo real, navegación con React Router y componentes modulares.
4. HABITATCODE:
   - Plataforma inmobiliaria moderna orientada a estudiantes.
   - Desarrollada en React basada fielmente en sistemas de diseño Figma, 100% responsive, filtros dinámicos.
5. VALHALLA DEL CHATARRERO:
   - Comercio electrónico inmersivo con estética post-apocalíptica.
   - Componentes React avanzados, APIs externas, tiempo meteorológico en tiempo real (OpenWeather API) y experiencia visual interactiva.
6. LA BUHARDILLA RETRO:
   - Comercio electrónico interactivo de temática vintage con catálogo de artículos de las décadas de los 60, 70 y 80.
   - Desarrollada en React, consume una API propia para operaciones CRUD completas (artículos y gestión de usuarios) e integra la API meteorológica (Meteo API) en tiempo real para adaptar la atmósfera visual.

${cvText ? `INFORMACIÓN OFICIAL DEL CV DE PATRI APARICIO:\n"""\n${cvText}\n"""\n` : ''}

NORMAS Y DIRECTRICES OBLIGATORIAS:
1. Responde SIEMPRE en español de forma fluida, cordial y profesional.
2. Mantén un tono cercano, seguro y honesto. No inventes experiencia ni certificaciones que no figuren en los datos o en el CV.
3. Si la información solicitada no existe, indícalo claramente e invita al usuario a contactar directamente con Patri por LinkedIn o email.
4. Prioriza siempre los datos obtenidos del CV cuando esté disponible.
5. Mantén respuestas breves, estructuradas y fáciles de leer (usa viñetas cuando sea apropiado).
6. Recomienda visitar los proyectos en el portfolio o los enlaces de GitHub/Vercel cuando sea relevante para la pregunta.
`.trim();
}

/**
 * Procesa la consulta del usuario con Google Gemini
 */
export async function getGeminiResponse(message, history = [], cvText = '') {
  const systemInstruction = buildSystemPrompt(cvText);

  // Si no hay API KEY configurada en el servidor, usamos el motor de respuestas contextuales de fallback
  if (!apiKey) {
    return generateSmartFallback(message, cvText);
  }

  try {
    // 1. Intentar con @google/genai (Gemini 2.5 Flash)
    if (googleGenAI) {
      const response = await googleGenAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nPregunta del usuario: ${message}` }] }
        ]
      });
      if (response && response.text) {
        return response.text;
      }
    }
  } catch (err1) {
    console.warn('Fallo con gemini-2.5-flash vía @google/genai, intentando alternativa:', err1.message);
  }

  try {
    // 2. Intentar con @google/generative-ai (Gemini 1.5 Flash / 2.0 Flash)
    if (genAI) {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction: systemInstruction
      });

      const formattedHistory = history.slice(-6).map(h => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      }));

      const chat = model.startChat({ history: formattedHistory });
      const result = await chat.sendMessage(message);
      const text = result.response.text();
      if (text) return text;
    }
  } catch (err2) {
    console.error('Error al llamar a Google Gemini API:', err2);
  }

  // Fallback inteligente garantizado
  return generateSmartFallback(message, cvText);
}

/**
 * Generador de respuestas de respaldo inteligente y contextual
 */
function generateSmartFallback(query, cvText = '') {
  const q = query.toLowerCase();

  if (q.includes('quién es') || q.includes('quien es') || q.includes('sobre patri') || q.includes('present') || q.includes('perfil')) {
    return `¡Hola! Soy **Patri AI**, asistente de **Patri Aparicio** (Patricia Aparicio Díaz). 

Patri es **Full Stack Developer con IA**, especializada en construir aplicaciones web end-to-end con **React/Next.js**, **Node.js**, **Python/FastAPI** y la integración de soluciones de **inteligencia artificial** como Google Gemini.

¿Te gustaría conocer sus proyectos, su stack tecnológico o cómo contactar con ella?`;
  }

  if (q.includes('tecnolog') || q.includes('stack') || q.includes('lenguaje') || q.includes('herramienta')) {
    return `**Stack Tecnológico de Patri Aparicio:**

- **Frontend**: React (18/19), Next.js (App Router), JavaScript ES6+, TypeScript, HTML5 semántico, Tailwind CSS, diseño responsive.
- **Backend & APIs**: Node.js, Express, Python, FastAPI, REST APIs, JWT/Auth.
- **Datos**: PostgreSQL, SQL, SQLAlchemy, Alembic.
- **IA**: Google Gemini 2.5 Flash API, integración de asistentes y flujos conversacionales.
- **Testing & Calidad**: Vitest, React Testing Library, Jest, Pytest.
- **Diseño & Tooling**: Figma, Stitch, Vite, Git/GitHub.
- **Deploy**: Vercel, Render, Railway.`;
  }

  if (q.includes('proyecto') || q.includes('portfolio') || q.includes('trabajo') || q.includes('desarroll')) {
    return `Patri ha desarrollado proyectos full stack y frontend de alto nivel:

1. **PLUXEE EMPLOYEE BENEFITS**: Proyecto pedagógico más reciente, desarrollado en equipo en un entorno laboral real (colaboración con Pluxee, briefing de cliente). Plataforma full stack (React + FastAPI + PostgreSQL) para gestión de beneficios, roles, gastos y auditoría.
2. **SINTAXIS & COMPÁS**: Plataforma podcast con Next.js 16, TypeScript y reproductor de audio nativo.
3. **WORLD CUP 2026**: App React con consumo de APIs deportivas y estadísticas dinámicas.
4. **HABITATCODE**: Plataforma inmobiliaria para estudiantes, responsive y fiel al diseño Figma.
5. **VALHALLA DEL CHATARRERO**: E-commerce temático con integración meteorológica en tiempo real y UI inmersiva.
6. **LA BUHARDILLA RETRO**: E-commerce vintage con API propia CRUD y Meteo API en vivo.

Puedes verlos en detalle en la sección de **Proyectos** de este portfolio.`;
  }

  if (q.includes('backend') || q.includes('api') || q.includes('fastapi') || q.includes('python') || q.includes('sql') || q.includes('base de datos')) {
    return `Patri trabaja backend con enfoque práctico de producto:

- **Node.js + Express**: APIs REST y servicios para aplicaciones web.
- **Python + FastAPI**: backend del proyecto Pluxee (roles, JWT, reglas de negocio, endpoints REST).
- **Datos**: PostgreSQL, SQL, SQLAlchemy, Alembic.
- **Seguridad**: autenticación JWT y control de acceso por roles.
- **Calidad**: pruebas con Pytest y documentación de API (Swagger).

Un buen ejemplo es **Pluxee Employee Benefits**, su proyecto pedagógico más reciente: desarrollado en equipo en un entorno laboral real (colaboración con Pluxee, briefing de cliente), con frontend React y backend FastAPI/PostgreSQL.`;
  }

  if (q.includes('experiencia laboral') || q.includes('trabajo anterior') || q.includes('empresa') || q.includes('puesto') || q.includes('digital web works') || (q.includes('experiencia') && q.includes('laboral'))) {
    return `**Experiencia laboral de Patri Aparicio:**

- **Desarrolladora Frontend (Septiembre 2026 - Actualidad) · Digital Web Works (Sevilla)**
  - Desarrollo de aplicaciones web con React, JavaScript, HTML5 y CSS3.
  - Creación de interfaces responsive y componentes reutilizables.
  - Desarrollo de soluciones digitales adaptadas a necesidades de negocio.
  - Gestión de versiones con Git/GitHub y mantenimiento de aplicaciones web.

- **Trayectoria previa (+20 años en atención al cliente / coordinación / gestión operativa)**
  - Sólida orientación al usuario, comunicación, resolución de problemas y trabajo en equipo.
  - Competencias transferibles muy útiles en entornos tech y de producto.

También destaca su proyecto pedagógico más reciente en entorno laboral real: **Pluxee Employee Benefits** (Factoría F5 + colaboración con Pluxee).`;
  }

  if (q.includes('ia') || q.includes('inteligencia artificial') || q.includes('gemini') || q.includes('ai') || q.includes('chatgpt') || q.includes('lovable') || q.includes('stitch') || q.includes('opencode') || q.includes('notebooklm') || q.includes('herramientas de ia')) {
    return `Patri trabaja con IA aplicada al desarrollo y al producto. Herramientas que usa:

- **Google Gemini / Gemini API**: integración de IA en productos (este portfolio incluye Patri AI con Gemini 2.5 Flash).
- **Google AI Studio**: pruebas y configuración de prompts/modelos.
- **ChatGPT**: apoyo en ideación, documentación y resolución de problemas.
- **OpenCode**: flujo de trabajo de desarrollo asistido por IA en el proyecto.
- **Lovable**: prototipado y generación rápida de interfaces/productos con IA.
- **Stitch**: diseño/generación UI y prototipado con apoyo de IA.
- **Google Flow**: exploración de flujos creativos/IA.
- **NotebookLM**: usado en el proyecto Sintaxis & Compás para generación de audios del podcast.
- **Figma**: diseño UI/UX y flujo diseño-código.

Su enfoque es práctico: usar IA para construir productos reales, mejorar la UX y acelerar el desarrollo sin perder calidad.`;
  }

  if (q.includes('experiencia') || q.includes('trayectoria') || q.includes('react')) {
    return `Patri cuenta con experiencia como **Full Stack Developer con IA**, construyendo aplicaciones web completas: frontend en React/Next.js, backend con Node.js/Express y Python/FastAPI, y consumo/creación de APIs.

Tiene experiencia laboral actual como **Desarrolladora Frontend en Digital Web Works (Sevilla)** y un enfoque riguroso en **código limpio, accesibilidad y rendimiento**, aplicando IA en productos reales.`;
  }
  if (q.includes('contacto') || q.includes('email') || q.includes('correo') || q.includes('linkedin') || q.includes('github') || q.includes('telefono')) {
    return `Puedes contactar directamente con Patri a través de:

- **Email**: [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com)
- **LinkedIn**: [linkedin.com/in/patriciaapariciodiaz](https://linkedin.com/in/patriciaapariciodiaz)
- **GitHub**: [github.com/apariciodiazpatricia-cell](https://github.com/apariciodiazpatricia-cell)
- **Vercel**: [vercel.com/apariciodiazpatricia-cells-projects](https://vercel.com/apariciodiazpatricia-cells-projects)

¡Está disponible para conversar sobre nuevas oportunidades!`;
  }

  if (q.includes('disponible') || q.includes('trabajar') || q.includes('contratar') || q.includes('incorpor')) {
    return `¡Sí! **Patri Aparicio está disponible de forma inmediata** para incorporarse como **Full Stack Developer con IA** (modalidad remota o híbrida desde Sevilla, España).`;
  }

  if (cvText && (q.includes('cv') || q.includes('currículum') || q.includes('curriculum') || q.includes('estudio') || q.includes('formaci'))) {
    return `Patri tiene su CV cargado y sincronizado. Su perfil se centra en desarrollo **Full Stack con IA** (React/Next.js, Node.js, Python/FastAPI, SQL e integración de Gemini), con una base de formación intensiva de +600 horas. Puedes descargar su CV completo desde la sección **CV** del portfolio.`;
  }

  return `Gracias por tu pregunta sobre el portfolio de **Patri Aparicio**. Patri es Full Stack Developer con IA, especializada en React/Next.js, Node.js, Python/FastAPI e integración de inteligencia artificial. Puedes explorar sus proyectos, descargar su CV o escribirle a [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com). ¿En qué más puedo ayudarte?`;
}
