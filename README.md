# Portfolio — Patri Aparicio

Portfolio profesional de **Patricia Aparicio Díaz (Patri Aparicio)**, **Full Stack Developer con IA**.

Aplicación web desarrollada con **React + Vite** con estética cyberpunk, secciones de perfil/proyectos/stack/CV/contacto y un **chatbot (Patri AI)** integrado con soporte para **Google Gemini** desde backend.

## Qué incluye

- **Hero / Perfil**: presentación, CTA y enlaces profesionales.
- **Sobre mí**: perfil técnico y enfoque full stack + IA.
- **Proyectos**: 6 proyectos destacados (full stack, frontend y productos con IA).
- **Stack / Skills**: frontend, backend, datos, testing e IA.
- **CV**: visor/descarga de PDF y sincronización de contexto para el chatbot.
- **Patri AI (chatbot)**: respuestas sobre perfil, experiencia, proyectos y contacto.
  - Modo con backend Gemini.
  - Fallback local en frontend si el backend no está disponible.
- **Widget de clima**: consulta de clima (vía backend o fallback).
- **Diseño responsive** con Tailwind CSS.

## Stack principal

- **Frontend**: React 19, Vite, Tailwind CSS, Lucide React
- **Backend (chat/CV/clima)**: Node.js, Express, Multer, pdf-parse
- **IA**: Google Gemini (`@google/genai` / `@google/generative-ai`)
- **Testing**: Vitest, Testing Library, jsdom

## Proyectos destacados (portfolio)

1. **Pluxee Employee Benefits** — Full stack (React + FastAPI + PostgreSQL). Proyecto pedagógico en entorno laboral real (Factoría F5 + colaboración con Pluxee).
2. **Sintaxis & Compás** — Next.js 16 + TypeScript + Tailwind 4 + reproductor de audio nativo.
3. **World Cup 2026** — React + APIs deportivas.
4. **HabitatCode** — Plataforma inmobiliaria (React + diseño Figma).
5. **Valhalla del Chatarrero** — E-commerce temático con APIs.
6. **La Buhardilla Retro** — E-commerce vintage con CRUD y API meteo.

## Requisitos

- Node.js 20+ (recomendado)
- npm

## Ejecutar en local

### 1) Frontend

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

### 2) Backend del chatbot (opcional, recomendado)

En otra terminal:

```bash
cd server
npm install
Copy-Item .env.example .env   # PowerShell (o copia manual del archivo)
npm run dev
```

El backend se levanta por defecto en `http://localhost:5000` y el frontend consume `http://localhost:5000/api`.

## Variables de entorno

### Frontend (`.env` en la raíz, opcional)

```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (`server/.env`)

```env
PORT=5000
GEMINI_API_KEY=tu_api_key_de_google_ai_studio
OPENWEATHER_API_KEY=opcional
```

- `GEMINI_API_KEY`: habilita respuestas IA con Gemini en el backend.
- `OPENWEATHER_API_KEY`: habilita clima real (si no se define, el backend responde con fallback).

## Scripts

### Raíz (frontend)

- `npm run dev` — entorno de desarrollo
- `npm run build` — build de producción
- `npm run preview` — previsualizar build
- `npm run test` — tests con Vitest
- `npm run lint` — lint

### `server/` (backend)

- `npm run dev` — servidor con watch (`node --watch`)
- `npm start` — servidor en modo normal

## Estructura (resumen)

```text
src/
  components/      # UI (Hero, About, Projects, TechStack, CV, Chatbot, etc.)
  context/         # Contexto de CV
  data/            # Datos centralizados del portfolio
  services/        # API cliente + extracción PDF
  tests/           # Tests (Vitest)
server/
  index.js         # API Express (chat, CV, weather)
  services/        # Integración Gemini
public/
  assets/          # Imágenes/CV público
```

## Notas

- El chatbot usa contexto del portfolio y del CV. Si actualizas contenido, revisa también:
  - `src/data/portfolioData.js`
  - `server/services/geminiService.js`
  - `src/services/api.js` (fallback local)
- El CV visible se sirve desde `public/assets/cv/patri-aparicio-cv.pdf`.

## Contacto

- Email: [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com)
- LinkedIn: [patriciaapariciodiaz](https://linkedin.com/in/patriciaapariciodiaz)
- GitHub: [apariciodiazpatricia-cell](https://github.com/apariciodiazpatricia-cell)
