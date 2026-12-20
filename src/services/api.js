import { portfolioData } from '../data/portfolioData';

// URL base del backend (en desarrollo local o en producción en Render/Railway)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Envía un mensaje al Asistente IA (Gemini 2.5 Flash en backend o fallback client-side)
 */
export async function sendChatMessage(message, history = [], cvText = '') {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

    const response = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        history,
        cvText
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      return data.reply;
    }
  } catch (error) {
    console.warn('Backend API no disponible o timeout, ejecutando motor IA local:', error.message);
  }

  // Motor de respuesta local contextual de alta precisión (Fallback garantizado)
  return getLocalSmartResponse(message, cvText);
}

/**
 * Sube un archivo PDF de CV al servidor y obtiene el texto extraído
 */
export async function uploadCvFile(file) {
  try {
    const formData = new FormData();
    formData.append('cvFile', file);

    const response = await fetch(`${API_BASE}/cv/upload`, {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.warn('Error subiendo al servidor, procesando extracción local:', error);
  }

  return null;
}

/**
 * Consulta el clima de OpenWeather (vía backend o directo)
 */
export async function fetchWeather(city = 'Seville') {
  const weatherCodeToText = (code, isDay) => {
    const map = {
      0: isDay ? 'Despejado' : 'Noche despejada',
      1: isDay ? 'Mayormente despejado' : 'Noche mayormente despejada',
      2: 'Parcialmente nublado',
      3: 'Nublado',
      45: 'Niebla', 48: 'Niebla con escarcha',
      51: 'Llovizna ligera', 53: 'Llovizna', 55: 'Llovizna intensa',
      61: 'Lluvia ligera', 63: 'Lluvia', 65: 'Lluvia intensa',
      71: 'Nieve ligera', 73: 'Nieve', 75: 'Nieve intensa',
      80: 'Chubascos ligeros', 81: 'Chubascos', 82: 'Chubascos fuertes',
      95: 'Tormenta',
    };
    return map[code] || 'Tiempo variable';
  };
  const weatherCodeToIcon = (code, isDay) => {
    if (code === 0 || code === 1) return isDay ? '01d' : '01n';
    if (code === 2) return isDay ? '02d' : '02n';
    if (code === 3) return isDay ? '03d' : '03n';
    if (code === 45 || code === 48) return '50d';
    if (code >= 51 && code <= 67) return '10d';
    if (code >= 71 && code <= 77) return '13d';
    if (code >= 80 && code <= 82) return '09d';
    if (code >= 95) return '11d';
    return isDay ? '01d' : '01n';
  };

  try {
    const res = await fetch(`${API_BASE}/weather?city=${city}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Weather backend no disponible, usando Open-Meteo:', e.message);
  }

  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=37.3886&longitude=-5.9823&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=Europe%2FMadrid';
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const current = data.current;
      const isDay = current.is_day === 1;
      return {
        city: 'Sevilla, ES',
        temp: Math.round(current.temperature_2m),
        condition: weatherCodeToText(current.weather_code, isDay),
        icon: weatherCodeToIcon(current.weather_code, isDay),
        humidity: Math.round(current.relative_humidity_2m),
        windSpeed: Math.round(current.wind_speed_10m),
        isMock: false
      };
    }
  } catch (e) {
    console.warn('Open-Meteo fallback error:', e.message);
  }

  return {
    city: 'Sevilla, ES',
    temp: null,
    condition: 'No disponible',
    icon: '01n',
    humidity: null,
    windSpeed: null,
    isMock: true
  };
}

/**
 * Respuestas inteligentes contextuales cuando el backend no está iniciado
 */function getLocalSmartResponse(message, cvText = '') {
  const q = message.toLowerCase();

  if (q.includes('quién es') || q.includes('quien es') || q.includes('sobre patri') || q.includes('present') || q.includes('perfil') || q.includes('hola') || q.includes('buenas')) {
    return `¡Hola! Soy **Patri AI**, asistente oficial de **Patri Aparicio** (Patricia Aparicio Díaz).

Patri es **Full Stack Developer con IA**, especializada en construir aplicaciones web end-to-end con **React/Next.js**, **Node.js**, **Python/FastAPI** e integración de **inteligencia artificial** (Google Gemini).

¿Te gustaría descubrir sus proyectos, su stack o su disponibilidad?`;
  }

  if (q.includes('tecnolog') || q.includes('stack') || q.includes('lenguaje') || q.includes('herramienta') || q.includes('testing') || q.includes('test')) {
    return `**Stack Tecnológico de Patri:**

- **Frontend**: React (18/19), Next.js (App Router), JavaScript (ES6+), TypeScript, Tailwind CSS.
- **Backend & APIs**: Node.js, Express, Python, FastAPI, REST APIs, JWT/Auth.
- **Datos**: PostgreSQL, SQL, SQLAlchemy, Alembic.
- **IA**: Google Gemini 2.5 Flash API (asistentes y flujos conversacionales).
- **Testing & QA**: Vitest, React Testing Library, Jest, Pytest.
- **Herramientas**: Git, GitHub, Vercel, Figma, Stitch.`;
  }

  if (q.includes('proyecto') || q.includes('portfolio') || q.includes('trabajos') || q.includes('desarroll')) {
    return `Patri ha desarrollado 6 proyectos clave:

1. **PLUXEE EMPLOYEE BENEFITS**: Proyecto pedagógico más reciente, desarrollado en equipo en un entorno laboral real (colaboración con Pluxee, briefing de cliente). Full stack con React + FastAPI + PostgreSQL.
2. **SINTAXIS & COMPÁS**: Plataforma podcast con Next.js 16, TypeScript y reproductor de audio nativo.
3. **WORLD CUP 2026**: App deportiva en tiempo real con estadísticas y filtros dinámicos.
4. **HABITATCODE**: Plataforma inmobiliaria estudiantil con diseño Figma y UX adaptativo.
5. **VALHALLA DEL CHATARRERO**: E-commerce temático con integración meteorológica en vivo.
6. **LA BUHARDILLA RETRO**: E-commerce vintage con API propia CRUD y Meteo API en vivo.

Puedes explorarlos en la sección **Proyectos**.`;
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

También destaca su proyecto pedagógico más reciente en entorno laboral real: **Pluxee Employee Benefits** (Factoría F5 + colaboración con Pluxee).`;
  }

  if (q.includes('backend') || q.includes('api') || q.includes('fastapi') || q.includes('python') || q.includes('sql') || q.includes('base de datos')) {
    return `Patri trabaja backend con enfoque de producto real:

- **Node.js + Express**: APIs REST y servicios web.
- **Python + FastAPI**: backend del proyecto Pluxee (JWT, roles, reglas de negocio, endpoints REST).
- **Datos**: PostgreSQL, SQL, SQLAlchemy, Alembic.
- **Calidad**: Pytest y documentación con Swagger.

Su proyecto más representativo aquí es **Pluxee Employee Benefits**, desarrollado en equipo en un entorno laboral real (colaboración con Pluxee).`;
  }

  if (q.includes('react') || q.includes('next')) {
    return `Patri tiene sólida experiencia en **React y Next.js**:
- Componentes reutilizables y arquitectura limpia.
- Hooks, estado y rutas dinámicas.
- Next.js 16 con App Router y TypeScript (proyecto Sintaxis & Compás).
- Integración de APIs, IA y diseño responsive de alta fidelidad.`;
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

  if (q.includes('experiencia') || q.includes('trayectoria')) {
    return `Patri cuenta con experiencia como **Full Stack Developer con IA**, construyendo aplicaciones web completas: frontend en React/Next.js, backend con Node.js/Express y Python/FastAPI, y consumo/creación de APIs.

Tiene experiencia laboral actual como **Desarrolladora Frontend en Digital Web Works (Sevilla)** y un enfoque riguroso en **código limpio, accesibilidad y rendimiento**, aplicando IA en productos reales.`;
  }
  if (q.includes('disponible') || q.includes('trabajar') || q.includes('contrat') || q.includes('incorpor')) {
    return `Sí. **Patri Aparicio tiene disponibilidad inmediata** para incorporarse como **Full Stack Developer con IA** en modalidad remota o híbrida/presencial (Sevilla, España).`;
  }

  if (q.includes('contacto') || q.includes('email') || q.includes('correo') || q.includes('linkedin') || q.includes('github') || q.includes('telefono')) {
    return `Puedes contactar con Patri aquí:

- **Email**: [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com)
- **LinkedIn**: [linkedin.com/in/patriciaapariciodiaz](https://linkedin.com/in/patriciaapariciodiaz)
- **GitHub**: [github.com/apariciodiazpatricia-cell](https://github.com/apariciodiazpatricia-cell)
- **Vercel**: [vercel.com/apariciodiazpatricia-cells-projects](https://vercel.com/apariciodiazpatricia-cells-projects)`;
  }

  if (cvText && (q.includes('cv') || q.includes('currículum') || q.includes('curriculum') || q.includes('estudio') || q.includes('formaci'))) {
    return `Patri tiene su CV actualizado en el portfolio. Puedes descargarlo en PDF desde la sección **CV** o preguntarme por su experiencia, formación y proyectos.`;
  }

  return `Patri Aparicio es Full Stack Developer con IA (React/Next.js, Node.js, Python/FastAPI e integración de Gemini). Puedes explorar sus proyectos, descargar su CV o escribirle a [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com). ¿En qué más puedo ayudarte?`;
}