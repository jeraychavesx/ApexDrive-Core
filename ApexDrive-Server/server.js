/**
 * ====================================================================
 *                 APEXDRIVE CORE - RACE CONTROL & TELEMETRY HUB
 * ====================================================================
 * Servidor LAN de telemetría en tiempo real, API REST de Torneos/Pasaporte
 * y Motor de Análisis Apex AI Coach para vehículos RC de competición.
 * ====================================================================
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');

const pilotsRouter = require('./routes/pilots');
const tournamentsRouter = require('./routes/tournaments');
const aiCoachRouter = require('./routes/aiCoach');
const telemetryEngine = require('./telemetry/telemetryEngine');
const simulator = require('./telemetry/simulator');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors({ origin: '*' }));
app.use(express.json());

// ====================================================================
// DETECCIÓN INTELIGENTE DE RUTAS DE LA APP MÓVIL (Frontend Auto-Discovery)
// ====================================================================
// Soporta cualquier distribución de carpetas en Visual Studio Code
const candidateFrontendDirs = [
  path.join(__dirname, '..', 'ApexDrive-Mobile-App'),
  path.join(__dirname, '..'),
  __dirname,
  path.join(__dirname, 'public'),
  process.cwd(),
  path.join(process.cwd(), 'ApexDrive-Mobile-App')
];

let activeFrontendDir = null;
let activeIndexFile = null;

// Registrar todas las carpetas válidas como estáticas
candidateFrontendDirs.forEach(dir => {
  try {
    if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
      app.use(express.static(dir));
      const testIndex = path.join(dir, 'index.html');
      if (!activeIndexFile && fs.existsSync(testIndex)) {
        activeFrontendDir = dir;
        activeIndexFile = testIndex;
      }
    }
  } catch (e) {
    // Continuar con los siguientes directorios
  }
});

// Rutas de API REST
app.use('/api/pilots', pilotsRouter);
app.use('/api/tournaments', tournamentsRouter);
app.use('/api/ai-coach', aiCoachRouter);

// Healthcheck y diagnóstico de latencia
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE_LAN',
    service: 'ApexDrive Race Control Server',
    version: '2.4.0',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    connectedWsClients: telemetryEngine.clients.size,
    frontendDir: activeFrontendDir || 'Auto-fallback',
    currentTelemetry: simulator.getTelemetryFrame()
  });
});

// Endpoint para activar Boost/Nitro vía REST
app.post('/api/telemetry/boost', (req, res) => {
  simulator.triggerBoost();
  telemetryEngine.broadcast({
    type: 'EVENT_BOOST_ACTIVATED',
    pilot: 'CyberRacer_X',
    durationMs: 3000
  });
  res.json({ success: true, message: 'Boost activado por 3 segundos' });
});

// ====================================================================
// ENRUTADOR RAÍZ '/' CON FALLBACK SEGURO
// ====================================================================
app.get('/', (req, res) => {
  // 1. Si ya se detectó un index.html válido, enviarlo
  if (activeIndexFile && fs.existsSync(activeIndexFile)) {
    return res.sendFile(activeIndexFile);
  }

  // 2. Re-escanear candidatos en tiempo de ejecución
  for (const dir of candidateFrontendDirs) {
    const testIndex = path.join(dir, 'index.html');
    if (fs.existsSync(testIndex)) {
      activeFrontendDir = dir;
      activeIndexFile = testIndex;
      return res.sendFile(activeIndexFile);
    }
  }

  // 3. Fallback informativo si index.html no está en ninguna ruta
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>ApexDrive Core - Race Control Hub</title>
      <style>
        body { background: #0b0e14; color: #e2e8f0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; box-sizing: border-box; }
        .card { background: #151a23; border: 1px solid #2d3748; border-top: 4px solid #00f0ff; border-radius: 12px; padding: 32px; max-width: 580px; width: 100%; box-shadow: 0 12px 32px rgba(0,0,0,0.5); }
        h1 { color: #00f0ff; margin-top: 0; font-size: 24px; display: flex; align-items: center; gap: 10px; }
        .status-badge { display: inline-block; background: rgba(0,240,255,0.15); color: #00f0ff; border: 1px solid #00f0ff; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-bottom: 16px; }
        p { line-height: 1.6; color: #a0aec0; }
        .code-box { background: #0d1117; border: 1px solid #30363d; border-radius: 6px; padding: 12px; font-family: monospace; font-size: 13px; color: #39ff14; overflow-x: auto; margin: 16px 0; }
        .links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
        .btn { background: #1a202c; color: #00f0ff; text-decoration: none; padding: 8px 16px; border-radius: 6px; border: 1px solid #2d3748; font-size: 13px; font-weight: 600; transition: all 0.2s; }
        .btn:hover { background: #00f0ff; color: #000; }
      </style>
    </head>
    <body>
      <div class="card">
        <span class="status-badge">● SERVIDOR LAN ACTIVO (PUERTO ${PORT})</span>
        <h1>🏎️ ApexDrive Race Control Server</h1>
        <p>El backend de telemetría y API REST está corriendo correctamente. Para ver la app móvil en esta URL, asegúrate de que el archivo <code>index.html</code> esté en la misma carpeta del proyecto.</p>
        <div class="code-box">
          WebSocket Telemetría: ws://localhost:${PORT}/ws/telemetry<br>
          Estado del Servidor:  http://localhost:${PORT}/api/health
        </div>
        <div class="links">
          <a class="btn" href="/api/health" target="_blank">Health Status</a>
          <a class="btn" href="/api/pilots" target="_blank">Pilotos API</a>
          <a class="btn" href="/api/tournaments" target="_blank">Torneos API</a>
          <a class="btn" href="/api/ai-coach/insights" target="_blank">AI Coach API</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Crear servidor HTTP y vincular WebSockets
const server = http.createServer(app);
telemetryEngine.initialize(server);

// Iniciar en 0.0.0.0 para ser accesible en toda la red local LAN / Wi-Fi
server.listen(PORT, '0.0.0.0', () => {
  console.log('\n===============================================================');
  console.log('       🏎️  APEXDRIVE CORE - RACE CONTROL & TELEMETRY HUB       ');
  console.log('===============================================================');
  console.log(`🌐 Servidor REST API activo en:  http://localhost:${PORT}`);
  console.log(`📡 WebSocket Telemetría en:      ws://localhost:${PORT}/ws/telemetry`);
  if (activeIndexFile) {
    console.log(`📱 App Web Móvil servida desde:  ${activeFrontendDir}`);
  }
  console.log('===============================================================');
  console.log('⚡ Conexión lista para móvil, manubrios propietarios y chasis RC.\n');
});
