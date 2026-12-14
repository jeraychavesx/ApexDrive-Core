/**
 * ApexDrive Core - Apex AI Telemetry Coach REST API
 * Diagnóstico automático de telemetría, deltas y recomendaciones de trazada.
 */

const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/ai-coach/insights - Obtener diagnósticos actuales
router.get('/insights', (req, res) => {
  const insights = db.getAiInsights();
  res.json({
    success: true,
    coachName: "APEX AI TELEMETRY ENGINE v2.4",
    analysisTimestamp: new Date().toISOString(),
    insights
  });
});

// POST /api/ai-coach/analyze - Analizar datos de una vuelta y generar diagnóstico
router.post('/analyze', (req, res) => {
  const { sector1Ms, sector2Ms, sector3Ms, apexSpeedKmH, brakeDistanceMeters } = req.body;

  const newInsights = [];

  // Diagnóstico Sector 1
  if (brakeDistanceMeters && brakeDistanceMeters > 16) {
    newInsights.push({
      id: `COACH-${Date.now()}-1`,
      sector: "Sector 1 (Horquilla)",
      status: "WARNING",
      badgeClass: "badge-amber",
      message: `Punto de frenada tardío (${brakeDistanceMeters}m). Frena 2 metros antes para entrar más pegado al piano.`
    });
  } else {
    newInsights.push({
      id: `COACH-${Date.now()}-1`,
      sector: "Sector 1 (Horquilla)",
      status: "OPTIMAL",
      badgeClass: "badge-green",
      message: "Frenada óptima y vértice perfecto. Tracción progresiva."
    });
  }

  // Diagnóstico Sector 2
  if (apexSpeedKmH && apexSpeedKmH < 44) {
    newInsights.push({
      id: `COACH-${Date.now()}-2`,
      sector: "Sector 2 (Eses Rápidas)",
      status: "CRITICAL",
      badgeClass: "badge-red",
      message: `Velocidad de ápice baja (${apexSpeedKmH} km/h). Mantén 40% de acelerador constante sin soltar.`
    });
  } else {
    newInsights.push({
      id: `COACH-${Date.now()}-2`,
      sector: "Sector 2 (Eses Rápidas)",
      status: "OPTIMAL",
      badgeClass: "badge-green",
      message: "Transición de pesos fluida y velocidad de ápice ideal."
    });
  }

  // Guardar en base de datos
  for (const insight of newInsights) {
    db.addAiInsight(insight);
  }

  res.json({
    success: true,
    message: "Análisis de vuelta completado por Apex AI",
    insights: db.getAiInsights()
  });
});

// POST /api/ai-coach/chat - Procesar consulta conversacional del Copiloto de Paddock
router.post('/chat', (req, res) => {
  const { message, mode } = req.body;
  const query = (message || '').toLowerCase();

  let responseText = "";
  let category = "GENERAL";

  if (query.includes('sector') || query.includes('curva') || query.includes('vuelta') || query.includes('tiempo') || query.includes('fren')) {
    category = "TELEMETRY";
    responseText = "📊 **Análisis de Telemetría (Sector Deltas):** Para optimizar tus vueltas en el trazado Zero-1, anticipa la frenada en la horquilla del Sector 1 a 14.5m del vértice. En el Sector 2 (eses rápidas), mantén un 45% de acelerador constante sin soltar para aprovechar la sustentación aerodinámica y ganar ~0.25s contra el Ghost Lap.";
  } else if (query.includes('peso') || query.includes('reglamento') || query.includes('báscula') || query.includes('bascula') || query.includes('chasis') || query.includes('zero-1')) {
    category = "RULEBOOK";
    responseText = "⚖️ **Reglamento Técnico FIA-Apex (Chasis Zero-1):** El peso reglamentario oficial en báscula es de **482g** con una tolerancia máxima de **±5g**. El chasis debe ser impreso en filamento **PETG Carbon**, montando el motor Brushless estandarizado de 3500KV con relación de piñón/corona 19T/48T.";
  } else if (query.includes('fpv') || query.includes('frecuencia') || query.includes('canal') || query.includes('video') || query.includes('5.8')) {
    category = "HARDWARE";
    responseText = "📡 **Setup de Transmisión FPV 5.8 GHz:** La frecuencia oficial para la grilla de teleoperación LAN es el canal **CH-R1 (5658 MHz)** a 25mW de potencia de transmisión. Asegúrate de que la antena circular polarizada esté a 90° respecto al suelo para evitar sombras de señal en curvas cerradas.";
  } else if (query.includes('batería') || query.includes('bateria') || query.includes('lipo') || query.includes('voltaje')) {
    category = "POWER";
    responseText = "🔋 **Gestión de Batería LiPo:** Las especificaciones oficiales exigen paquetes **LiPo 2S 7.4V de 1500mAh 100C**. La alarma de telemetría de corte de seguridad se dispara automáticamente a los 3.3V por celda (6.6V totales) para proteger el variador PWM.";
  } else if (query.includes('boost') || query.includes('nitro') || query.includes('turbo')) {
    category = "TACTICS";
    responseText = "⚡ **Estrategia de Boost:** Dispones de 1 activación de Boost Nitro (3.0s) por stint de carrera. El momento óptimo de activación es al salir de la curva 4 encarando la recta principal, cuando la telemetría registra > 80% de tracción en el eje trasero.";
  } else if (query.includes('licencia') || query.includes('superlicencia') || query.includes('elo') || query.includes('puntos')) {
    category = "PASSPORT";
    responseText = "🏆 **Superlicencia FIA-Apex & Ranking ELO:** Los pilotos inician en Clase C con 1,000 Puntos ELO. Para ascender a S-Class Pro requieres superar los 1,200 Puntos ELO, registrar al menos 10 podios oficiales y mantener 12/12 puntos de superlicencia limpios sin penalizaciones de boxes.";
  } else {
    category = "COPILOT";
    responseText = `🤖 **Apex AI Copilot:** He procesado tu consulta: *"${message}"*. Nuestro sistema de telemetría LAN se encuentra registrando datos en vivo a < 12ms. Puedes pedirme diagnósticos de vuelta fantasma, especificaciones técnicas del chasis Zero-1 PETG Carbon o la guía de configuración del canal FPV 5.8 GHz.`;
  }

  res.json({
    success: true,
    category,
    response: responseText,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;

