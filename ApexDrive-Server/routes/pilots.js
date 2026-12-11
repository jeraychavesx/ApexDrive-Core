/**
 * ApexDrive Core - Pilots & Passport REST API
 * Gestión del perfil de piloto, estadísticas ELO, licencias y telemetría de carrera.
 */

const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/pilots - Obtener todos los pilotos
router.get('/', (req, res) => {
  const pilots = db.getPilots();
  res.json({ success: true, count: pilots.length, pilots });
});

// GET /api/pilots/:id - Obtener pasaporte de un piloto específico
router.get('/:id', (req, res) => {
  const pilot = db.getPilotById(req.params.id);
  if (!pilot) {
    return res.status(404).json({ success: false, error: 'Piloto no encontrado' });
  }
  res.json({ success: true, pilot });
});

// PUT /api/pilots/:id - Actualizar pasaporte o configuración RF
router.put('/:id', (req, res) => {
  const updated = db.updatePilot(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Piloto no encontrado para actualizar' });
  }
  res.json({ success: true, pilot: updated, message: 'Pasaporte de piloto actualizado exitosamente' });
});

module.exports = router;
