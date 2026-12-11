/**
 * ApexDrive Core - Persistence & Database Engine
 * Almacenamiento local atómico y reactivo en JSON para configuración de pista,
 * pasaportes de pilotos, inscripciones de torneos y sesiones de telemetría.
 */

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'apexdrive_db.json');

// Estado inicial por defecto de la base de datos
const INITIAL_DATA = {
  pilots: [
    {
      id: "PILOT-APX-01",
      callsign: "KAIZEN-01",
      fullName: "Alex 'Kaizen' Silva",
      avatar: "assets/img/team/pilot_1.png",
      licenseTier: "APEX S-CLASS",
      eloRating: 1845,
      wins: 24,
      podiums: 42,
      racesCount: 58,
      fastestLap: "00:41.820",
      chassisSpec: "Zero-1 Modular PETG • Brushless 3500KV",
      fpvChannel: "CH-R1 (5658 MHz)",
      telemetryStats: {
        topSpeedKmH: 84.6,
        avgApexSpeedKmH: 48.2,
        consistencyRating: 94.8,
        brakeEfficiencyPct: 91.2
      }
    },
    {
      id: "PILOT-APX-02",
      callsign: "VALKYRIE-09",
      fullName: "Elena 'Valkyrie' Rostova",
      avatar: "assets/img/team/pilot_2.png",
      licenseTier: "APEX S-CLASS",
      eloRating: 1812,
      wins: 19,
      podiums: 38,
      racesCount: 51,
      fastestLap: "00:42.105",
      chassisSpec: "Zero-1 Modular PETG • Brushless 3500KV",
      fpvChannel: "CH-R2 (5695 MHz)",
      telemetryStats: {
        topSpeedKmH: 83.9,
        avgApexSpeedKmH: 49.0,
        consistencyRating: 93.1,
        brakeEfficiencyPct: 89.5
      }
    }
  ],
  tournaments: [
    {
      id: "TOR-2026-01",
      title: "Copa Zero-1 LAN Masters",
      subtitle: "Circuito Nocturno Apex Core • 12 Vueltas",
      date: "14 OCT 2026 • 20:00 GMT-5",
      chassisSpec: "Zero-1 Estandarizado (3500KV / LiPo 2S)",
      status: "Inscripciones Abiertas",
      registeredCount: 14,
      maxPilots: 16,
      prize: "$1,200 USD + Trofeo Apex",
      trackLengthMeters: 450,
      bestLapRecord: "00:41.820",
      registrations: [
        {
          registrationId: "REG-APX-8491",
          pilotId: "PILOT-APX-01",
          callsign: "KAIZEN-01",
          chassisSpec: "Zero-1 Estandarizado (3500KV / LiPo 2S)",
          registeredAt: "2026-10-01T14:20:00Z",
          qrPass: "APEX-PASS-REG-8491-KAIZEN",
          status: "CONFIRMADO_BOXES"
        }
      ]
    },
    {
      id: "TOR-2026-02",
      title: "Cyberpunk Sprint Nocturno",
      subtitle: "Pista Técnica Shinjuku RC • 8 Vueltas",
      date: "28 OCT 2026 • 21:30 GMT-5",
      chassisSpec: "Zero-1 Estandarizado (3500KV / LiPo 2S)",
      status: "Inscripciones Abiertas",
      registeredCount: 8,
      maxPilots: 12,
      prize: "$800 USD + Baterías Graphene",
      trackLengthMeters: 380,
      bestLapRecord: "00:38.450",
      registrations: []
    }
  ],
  ghostLaps: [
    {
      id: "GHOST-REF-BEST",
      trackId: "TRACK-APX-01",
      pilotCallsign: "KAIZEN-01 (Record)",
      lapTimeMs: 41820,
      lapTimeFormatted: "00:41.820",
      sector1Ms: 12450,
      sector2Ms: 14820,
      sector3Ms: 14550,
      topSpeedKmH: 84.6,
      telemetryPointsCount: 420
    }
  ],
  aiCoachInsights: [
    {
      id: "COACH-INSIGHT-01",
      sector: "Sector 1 (Horquilla)",
      status: "OPTIMAL",
      badgeClass: "badge-green",
      message: "Frenada óptima al 92% a 14 metros del vértice. Salida en tracción limpia."
    },
    {
      id: "COACH-INSIGHT-02",
      sector: "Sector 2 (Eses Rápidas)",
      status: "WARNING",
      badgeClass: "badge-amber",
      message: "Subviraje detectado. Suelta acelerador 0.2s antes para mantener el radio interno."
    },
    {
      id: "COACH-INSIGHT-03",
      sector: "Sector 3 (Recta Principal)",
      status: "CRITICAL",
      badgeClass: "badge-red",
      message: "Tardanza de 0.4s en llegar a 100% de acelerador en la salida de curva 7."
    }
  ]
};

class Database {
  constructor() {
    this.data = this.loadDatabase();
  }

  loadDatabase() {
    try {
      if (!fs.existsSync(DB_PATH)) {
        fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
        return INITIAL_DATA;
      }
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      console.warn('⚠️ Error al leer la base de datos, inicializando con valores predeterminados:', err.message);
      return INITIAL_DATA;
    }
  }

  saveDatabase() {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('❌ Error al guardar en base de datos:', err);
    }
  }

  // Métodos de Pilotos
  getPilots() {
    return this.data.pilots;
  }

  getPilotById(id) {
    return this.data.pilots.find(p => p.id === id || p.callsign.toLowerCase() === id.toLowerCase());
  }

  updatePilot(id, updates) {
    const pilot = this.getPilotById(id);
    if (!pilot) return null;
    Object.assign(pilot, updates);
    this.saveDatabase();
    return pilot;
  }

  // Métodos de Torneos
  getTournaments() {
    return this.data.tournaments;
  }

  getTournamentById(id) {
    return this.data.tournaments.find(t => t.id === id);
  }

  registerForTournament(tournamentId, pilotData) {
    const tournament = this.getTournamentById(tournamentId);
    if (!tournament) return { success: false, error: 'Torneo no encontrado' };

    if (tournament.registeredCount >= tournament.maxPilots) {
      return { success: false, error: 'Cupos agotados para este torneo' };
    }

    // Verificar si ya está inscrito
    const alreadyRegistered = tournament.registrations.some(
      r => r.pilotId === pilotData.pilotId || r.callsign.toLowerCase() === pilotData.callsign.toLowerCase()
    );

    if (alreadyRegistered) {
      return { success: false, error: 'El piloto ya se encuentra registrado en este torneo' };
    }

    const regId = `REG-APX-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRegistration = {
      registrationId: regId,
      pilotId: pilotData.pilotId || "PILOT-APX-01",
      callsign: pilotData.callsign || "KAIZEN-01",
      chassisSpec: tournament.chassisSpec,
      registeredAt: new Date().toISOString(),
      qrPass: `APEX-PASS-${regId}-${pilotData.callsign || 'PILOT'}`,
      status: "CONFIRMADO_BOXES"
    };

    tournament.registrations.push(newRegistration);
    tournament.registeredCount = tournament.registrations.length;
    this.saveDatabase();

    return { success: true, registration: newRegistration, tournament };
  }

  // Métodos de Ghost Laps & Telemetría
  getGhostLap(trackId = "TRACK-APX-01") {
    return this.data.ghostLaps.find(g => g.trackId === trackId) || this.data.ghostLaps[0];
  }

  saveGhostLap(lapData) {
    const existingIndex = this.data.ghostLaps.findIndex(g => g.trackId === lapData.trackId);
    if (existingIndex >= 0) {
      this.data.ghostLaps[existingIndex] = lapData;
    } else {
      this.data.ghostLaps.push(lapData);
    }
    this.saveDatabase();
    return lapData;
  }

  // Métodos de AI Coach
  getAiInsights() {
    return this.data.aiCoachInsights;
  }

  addAiInsight(insight) {
    this.data.aiCoachInsights.unshift(insight);
    if (this.data.aiCoachInsights.length > 10) {
      this.data.aiCoachInsights.pop();
    }
    this.saveDatabase();
    return insight;
  }
}

module.exports = new Database();
