/**
 * ApexDrive Core - Tournaments & LAN Events REST API
 * Gestión de eventos, inscripciones con chasis único y validación de pases QR en boxes.
 */

const express = require('express');
const router = express.Router();
const db = require('../database');

// GET /api/tournaments - Listar todos los torneos disponibles
router.get('/', (req, res) => {
  const tournaments = db.getTournaments();
  res.json({ success: true, count: tournaments.length, tournaments });
});

// GET /api/tournaments/:id - Detalle de un torneo específico
router.get('/:id', (req, res) => {
  const tournament = db.getTournamentById(req.params.id);
  if (!tournament) {
    return res.status(404).json({ success: false, error: 'Torneo no encontrado' });
  }
  res.json({ success: true, tournament });
});

// POST /api/tournaments/:id/register - Registrar piloto en el torneo
router.post('/:id/register', (req, res) => {
  const { pilotId, callsign } = req.body;
  
  if (!callsign && !pilotId) {
    return res.status(400).json({ success: false, error: 'Se requiere callsign o pilotId para la inscripción' });
  }

  const result = db.registerForTournament(req.params.id, { pilotId, callsign });
  
  if (!result.success) {
    return res.status(400).json(result);
  }

  res.status(201).json({
    success: true,
    message: '¡Inscripción confirmada! Pase de boxes generado.',
    registration: result.registration,
    tournament: result.tournament
  });
});

// POST /api/tournaments/verify-qr - Validar QR Pass en escáner de boxes
router.post('/verify-qr', (req, res) => {
  const { qrPass } = req.body;
  if (!qrPass) {
    return res.status(400).json({ success: false, error: 'Falta código QR para validación' });
  }

  const tournaments = db.getTournaments();
  for (const t of tournaments) {
    const reg = t.registrations.find(r => r.qrPass === qrPass);
    if (reg) {
      return res.json({
        success: true,
        valid: true,
        tournamentTitle: t.title,
        registration: reg
      });
    }
  }

  res.status(404).json({ success: false, valid: false, error: 'Pase QR no encontrado o inválido' });
});

module.exports = router;
