export type ScreenTab = 'cockpit' | 'ghost' | 'tournaments' | 'passport';

export type RaceFlag = 'GREEN' | 'YELLOW' | 'CHECKERED' | 'RED';

export interface TelemetryData {
  speed: number;
  rpm: number;
  maxRpm: number;
  gear: number;
  throttlePercent: number;
  delta: number; // e.g. -0.28 or +0.15
  currentLap: number;
  totalLaps: number;
  position: number;
  totalDrivers: number;
  bestLapTime: string;
  currentLapTime: string;
  fpvCamera: 'CAM 1 - ON-BOARD' | 'CAM 2 - CHICANE' | 'CAM 3 - OVERVIEW';
  flag: RaceFlag;
  latencyMs: number;
  signalStrength: number;
}

export interface SectorTime {
  sector: 'S1' | 'S2' | 'S3';
  name: string;
  current: number; // in seconds
  personalBest: number;
  recordBest: number;
  status: 'purple' | 'green' | 'yellow'; // purple = session best, green = personal best, yellow = no improvement
}

export interface GhostComparison {
  circuitName: string;
  circuitId: string;
  targetLapTime: string;
  targetPilot: string;
  myLapTime: string;
  deltaOverall: string;
  sectors: SectorTime[];
  speedPoints: { distance: number; mySpeed: number; ghostSpeed: number }[];
}

export interface Tournament {
  id: string;
  title: string;
  date: string;
  time: string;
  circuit: string;
  status: 'LIVE' | 'OPEN' | 'UPCOMING';
  registeredCount: number;
  maxCapacity: number;
  prizePool: string;
  format: string;
  description: string;
  isRegistered?: boolean;
}

export interface PilotProfile {
  id: string;
  gamertag: string;
  fullName: string;
  team: string;
  eloRating: number;
  rankTitle: string;
  totalRaces: number;
  wins: number;
  podiums: number;
  winRate: string;
  goldTrophies: number;
  silverTrophies: number;
  bronzeTrophies: number;
  bestLapRecord: string;
  favoriteCircuit: string;
  avatarSeed: string;
}

export interface AiCoachInsight {
  title: string;
  category: 'FRENADA' | 'ACELERACIÓN' | 'TRAZADA' | 'RITMO';
  summary: string;
  impactTime: string; // e.g. "-0.24s"
  detailedTip: string;
  circuitTip: string;
}
