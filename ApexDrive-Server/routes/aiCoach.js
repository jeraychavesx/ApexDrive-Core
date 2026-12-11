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

module.exports = router;
