<div align="center">
  <img src="./public/banner-readme.svg" alt="Patri Aparicio — Full Stack Developer con IA" width="100%" />
</div>

<br/>

<div align="center">

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-00FF66?style=for-the-badge&logo=vercel&logoColor=black)](https://patricia-aparicio-dev.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Patricia_Aparicio-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/patriciaapariciodiaz/)
[![GitHub](https://img.shields.io/badge/GitHub-apariciodiazpatricia--cell-111111?style=for-the-badge&logo=github&logoColor=white)](https://github.com/apariciodiazpatricia-cell)
[![Email](https://img.shields.io/badge/Email-Contact_Me-FF00CC?style=for-the-badge&logo=gmail&logoColor=white)](mailto:apariciodiazpatricia@gmail.com)

</div>

---

## 👩‍💻 Sobre mí

Soy **Patricia Aparicio Díaz (Patri Aparicio)**, **Full Stack Developer con IA** desde **Sevilla, España**.

Desarrollo experiencias digitales donde tecnología, diseño e inteligencia artificial se encuentran: interfaces modernas con React/Next.js, APIs y backend con Node.js/Python, y productos web con integración real de IA.

- 💼 **Disponible para proyectos y oportunidades Full Stack** (remoto / híbrido)
- 🤖 **IA aplicada a producto**: Gemini API, Google AI Studio, ChatGPT, OpenCode, Lovable, Stitch, Google Flow, NotebookLM
- 📍 Sevilla, España

## 📬 Contacto

| Canal | Enlace |
|---|---|
| **Email** | [apariciodiazpatricia@gmail.com](mailto:apariciodiazpatricia@gmail.com) |
| **LinkedIn** | [linkedin.com/in/patriciaapariciodiaz](https://www.linkedin.com/in/patriciaapariciodiaz/) |
| **GitHub** | [github.com/apariciodiazpatricia-cell](https://github.com/apariciodiazpatricia-cell) |
| **Portfolio** | [patricia-aparicio-dev.vercel.app](https://patricia-aparicio-dev.vercel.app/) |

## 🖥️ Capturas reales del portfolio

<div align="center">
  <img src="./public/assets/screenshots/portfolio-hero.png" alt="Captura real del portfolio - Hero" width="100%" />
  <br/><br/>
  <img src="./public/assets/screenshots/portfolio-section.png" alt="Captura real del portfolio - Sección" width="100%" />
</div>

## ⚡ Qué incluye este portfolio

- **Hero / Perfil** con presentación, CTA y enlaces profesionales.
- **Sobre mí** con enfoque Full Stack + IA.
- **Proyectos** con demos, repositorios y capturas/videos.
- **Stack / Skills** (frontend, backend, datos, testing e IA).
- **CV** con visor/descarga PDF y contexto para el chatbot.
- **Patri AI (chatbot)** con Gemini + fallback local.
- **Widget de clima real** (Open-Meteo / backend).
- **Diseño cyberpunk responsive**.

## 🛠️ Stack técnico

- **Frontend:** React 19, Vite, Tailwind CSS, Lucide React
- **Backend (chat/CV/clima):** Node.js, Express, Multer, pdf-parse
- **IA:** Google Gemini (`@google/genai` / `@google/generative-ai`)
- **Testing:** Vitest, Testing Library, jsdom

## 🚀 Proyectos destacados

1. **Pluxee Employee Benefits** — Full stack (React + FastAPI + PostgreSQL). Proyecto pedagógico en entorno laboral real (Factoría F5 + colaboración con Pluxee).
2. **Sintaxis & Compás** — Next.js 16 + TypeScript + Tailwind 4 + reproductor de audio nativo.
3. **World Cup 2026** — React + APIs deportivas.
4. **HabitatCode** — Plataforma inmobiliaria (React + diseño Figma).
5. **Valhalla del Chatarrero** — E-commerce temático con APIs.
6. **La Buhardilla Retro** — E-commerce vintage con CRUD y API meteo.

## 💻 Ejecutar en local

### 1) Frontend

```bash
npm install
npm run dev
```

### 2) Backend del chatbot (opcional)

```bash
cd server
npm install
Copy-Item .env.example .env
npm run dev
```

Variables en `server/.env`:

```env
PORT=5000
GEMINI_API_KEY=tu_api_key_de_google_ai_studio
OPENWEATHER_API_KEY=opcional
```

## 📁 Estructura (resumen)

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
  assets/          # Imágenes, CV público, capturas
```

## ✅ Scripts

- `npm run dev` — desarrollo
- `npm run build` — build de producción
- `npm run test` — tests
- `npm run lint` — lint

---

<div align="center">
  <img src="./public/banner-readme-footer.svg" alt="Patri Aparicio — Contacto" width="100%" />

  <br/>

  **[Portfolio](https://patricia-aparicio-dev.vercel.app/)** · **[LinkedIn](https://www.linkedin.com/in/patriciaapariciodiaz/)** · **[GitHub](https://github.com/apariciodiazpatricia-cell)** · **[Email](mailto:apariciodiazpatricia@gmail.com)**

</div>
