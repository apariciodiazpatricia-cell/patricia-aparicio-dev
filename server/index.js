import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import { getGeminiResponse } from './services/geminiService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Directorios de CV
const cvUploadDir = path.join(__dirname, '..', 'src', 'assets', 'cv');
if (!fs.existsSync(cvUploadDir)) {
  fs.mkdirSync(cvUploadDir, { recursive: true });
}

// Configuración de Multer para almacenar el PDF del CV
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, cvUploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, 'patri-aparicio-cv.pdf');
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB máximo
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos en formato PDF'));
    }
  }
});

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir la carpeta de assets de CV de forma estática para descargas
app.use('/cv-files', express.static(cvUploadDir));

/**
 * Health check
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Patri Aparicio Portfolio API',
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString()
  });
});

/**
 * Endpoint de Chat con Gemini 2.5 Flash
 * POST /api/chat
 * Body: { message: string, history?: array, cvText?: string }
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [], cvText = '' } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'El mensaje es obligatorio' });
    }

    const reply = await getGeminiResponse(message, history, cvText);
    res.json({ reply, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error('Error en /api/chat:', error);
    res.status(500).json({
      error: 'Error procesando la consulta',
      reply: 'Ha ocurrido un error al contactar con el asistente. Por favor, intenta de nuevo o escribe directamente a apariciodiazpatricia@gmail.com.'
    });
  }
});

/**
 * Endpoint para subir y extraer texto del CV
 * POST /api/cv/upload
 */
app.post('/api/cv/upload', upload.single('cvFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se ha adjuntado ningún archivo PDF' });
    }

    const filePath = req.file.path;
    const dataBuffer = fs.readFileSync(filePath);

    // Extracción automática del texto usando pdf-parse
    let extractedText = '';
    try {
      const pdfData = await pdfParse(dataBuffer);
      extractedText = pdfData.text ? pdfData.text.trim() : '';
    } catch (parseErr) {
      console.warn('Advertencia al parsear PDF con pdf-parse:', parseErr.message);
      extractedText = 'CV cargado correctamente en formato PDF.';
    }

    // Guardar copia del texto extraído
    const textPath = path.join(cvUploadDir, 'cv-extracted-text.txt');
    fs.writeFileSync(textPath, extractedText, 'utf-8');

    res.json({
      success: true,
      message: 'CV subido y texto extraído correctamente',
      fileName: req.file.originalname,
      savedAs: req.file.filename,
      fileSize: req.file.size,
      textLength: extractedText.length,
      extractedText: extractedText
    });
  } catch (error) {
    console.error('Error al subir CV:', error);
    res.status(500).json({ error: error.message || 'Error al procesar el archivo PDF' });
  }
});

/**
 * Endpoint para obtener el estado actual del CV cargado
 * GET /api/cv/status
 */
app.get('/api/cv/status', (req, res) => {
  try {
    const pdfPath = path.join(cvUploadDir, 'patri-aparicio-cv.pdf');
    const textPath = path.join(cvUploadDir, 'cv-extracted-text.txt');

    const hasPdf = fs.existsSync(pdfPath);
    let extractedText = '';

    if (fs.existsSync(textPath)) {
      extractedText = fs.readFileSync(textPath, 'utf-8');
    }

    res.json({
      hasCv: hasPdf,
      fileName: hasPdf ? 'patri-aparicio-cv.pdf' : null,
      text: extractedText,
      url: hasPdf ? '/assets/cv/patri-aparicio-cv.pdf' : null
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al consultar estado del CV' });
  }
});

/**
 * Endpoint de clima (OpenWeather si hay API key, si no Open-Meteo gratis)
 * GET /api/weather?city=Seville
 */
app.get('/api/weather', async (req, res) => {
  const city = req.query.city || 'Seville,ES';
  const apiKey = process.env.OPENWEATHER_API_KEY;

  const weatherCodeToText = (code, isDay) => {
    const map = {
      0: isDay ? 'Despejado' : 'Noche despejada',
      1: isDay ? 'Mayormente despejado' : 'Noche mayormente despejada',
      2: 'Parcialmente nublado',
      3: 'Nublado',
      45: 'Niebla',
      48: 'Niebla con escarcha',
      51: 'Llovizna ligera',
      53: 'Llovizna',
      55: 'Llovizna intensa',
      61: 'Lluvia ligera',
      63: 'Lluvia',
      65: 'Lluvia intensa',
      71: 'Nieve ligera',
      73: 'Nieve',
      75: 'Nieve intensa',
      80: 'Chubascos ligeros',
      81: 'Chubascos',
      82: 'Chubascos fuertes',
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

  if (apiKey) {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=es&appid=${apiKey}`);
      if (!response.ok) throw new Error('Error al consultar OpenWeather');
      const data = await response.json();
      return res.json({
        city: `${data.name}, ${data.sys.country}`,
        temp: Math.round(data.main.temp),
        condition: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6),
        isMock: false
      });
    } catch (error) {
      console.warn('OpenWeather falló, usando Open-Meteo:', error.message);
    }
  }

  try {
    // Fallback real sin API key: Open-Meteo (Sevilla)
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=37.3886&longitude=-5.9823&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=Europe%2FMadrid';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al consultar Open-Meteo');
    const data = await response.json();
    const current = data.current;
    const isDay = current.is_day === 1;
    return res.json({
      city: 'Sevilla, ES',
      temp: Math.round(current.temperature_2m),
      condition: weatherCodeToText(current.weather_code, isDay),
      icon: weatherCodeToIcon(current.weather_code, isDay),
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      isMock: false
    });
  } catch (error) {
    return res.json({
      city: 'Sevilla, ES',
      temp: null,
      condition: 'No disponible',
      icon: '01n',
      humidity: null,
      windSpeed: null,
      isMock: true
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend de Patri Aparicio activo en http://localhost:${PORT}`);
});
