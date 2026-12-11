import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ScreenTab,
  TelemetryData,
  RaceFlag,
  Tournament,
  PilotProfile,
  GhostComparison,
  AiCoachInsight
} from '../types';

interface AppContextType {
  activeTab: ScreenTab;
  setActiveTab: (tab: ScreenTab) => void;
  telemetry: TelemetryData;
  setTelemetry: React.Dispatch<React.SetStateAction<TelemetryData>>;
  tournaments: Tournament[];
  registerForTournament: (tournamentId: string, pilotData: { nick: string; team: string; category: string }) => boolean;
  pilotProfile: PilotProfile;
  ghostData: GhostComparison;
  aiCoachInsight: AiCoachInsight;
  isAiModalOpen: boolean;
  setIsAiModalOpen: (open: boolean) => void;
  cycleCamera: () => void;
  setFlag: (flag: RaceFlag) => void;
  isAccelerating: boolean;
  setIsAccelerating: (accel: boolean) => void;
}

const defaultTournaments: Tournament[] = [
  {
    id: 'TRN-2026-01',
    title: 'ApexDrive Grand Prix Bogotá 2026',
    date: '10 Oct 2026',
    time: '18:00 HRS',
    circuit: 'TRK-01 Speed-Ring (LAN Centro)',
    status: 'LIVE',
    registeredCount: 16,
    maxCapacity: 16,
    prizePool: '$2,500 USD + Trofeo Físico Apex',
    format: 'Manga Eliminatoria 10 Vueltas (Chasis Zero-1)',
    description: 'La manga estelar presencial con teleoperación FPV en pista real. Acceso a telemetría en vivo y podio oficial.',
    isRegistered: true,
  },
  {
    id: 'TRN-2026-02',
    title: 'Sprint Cup Edición Neón',
    date: '17 Oct 2026',
    time: '19:30 HRS',
    circuit: 'TRK-03 SnakeBite Drift Zone',
    status: 'OPEN',
    registeredCount: 11,
    maxCapacity: 16,
    prizePool: '$1,000 USD + Set Neumáticos Pro',
    format: 'Clasificatoria 1v1 Time Attack',
    description: 'Circuito técnico de alta exigencia para derrapes y consistencia en curvas en S.',
    isRegistered: false,
  },
  {
    id: 'TRN-2026-03',
    title: 'Torneo Nocturno Endurance LiPo',
    date: '24 Oct 2026',
    time: '20:00 HRS',
    circuit: 'TRK-05 Infinity Loop (Paso Elevado)',
    status: 'OPEN',
    registeredCount: 6,
    maxCapacity: 16,
    prizePool: '$1,800 USD + Baterías LiPo 2S Spec',
    format: 'Carrera de 25 Vueltas con Parada Táctica en Pits',
    description: 'Manga de resistencia pura donde la estrategia de aceleración y gestión de batería definen al ganador.',
    isRegistered: false,
  },
  {
    id: 'TRN-2026-04',
    title: 'Rookie Apex Cup #4 (LAN Bogotá)',
    date: '07 Nov 2026',
    time: '16:00 HRS',
    circuit: 'TRK-04 The Grid 90°',
    status: 'UPCOMING',
    registeredCount: 2,
    maxCapacity: 16,
    prizePool: '$600 USD + Membresía Apex Pro',
    format: 'Iniciación E-Sports Físicos',
    description: 'Exclusivo para pilotos con ELO menor a 1,000. Chasis provisto por la organización.',
    isRegistered: false,
  }
];

const initialPilot: PilotProfile = {
  id: 'PLT-9921',
  gamertag: 'CyberRacer_X',
  fullName: 'Santiago Chaves',
  team: 'Redline Dynamics',
  eloRating: 1250,
  rankTitle: 'APEX MASTER PILOT (TIER 1)',
  totalRaces: 48,
  wins: 18,
  podiums: 34,
  winRate: '37.5%',
  goldTrophies: 12,
  silverTrophies: 9,
  bronzeTrophies: 13,
  bestLapRecord: '34.215s',
  favoriteCircuit: 'TRK-01 Apex Speed-Ring',
  avatarSeed: 'CyberRacer',
};

const initialGhost: GhostComparison = {
  circuitName: 'TRK-01 Apex Speed-Ring',
  circuitId: 'TRK-01',
  targetLapTime: '33.980s',
  targetPilot: 'Ghost Record (Vortex_JP)',
  myLapTime: '34.215s',
  deltaOverall: '+0.235s',
  sectors: [
    { sector: 'S1', name: 'Recta Principal & Curva 1', current: 11.24, personalBest: 11.18, recordBest: 11.10, status: 'purple' },
    { sector: 'S2', name: 'Chicana Técnica en S', current: 12.82, personalBest: 12.60, recordBest: 12.45, status: 'yellow' },
    { sector: 'S3', name: 'Horquilla y Aceleración', current: 10.15, personalBest: 10.15, recordBest: 10.43, status: 'green' }
  ],
  speedPoints: [
    { distance: 0, mySpeed: 42, ghostSpeed: 43 },
    { distance: 20, mySpeed: 52, ghostSpeed: 54 },
    { distance: 40, mySpeed: 38, ghostSpeed: 41 },
    { distance: 60, mySpeed: 32, ghostSpeed: 30 },
    { distance: 80, mySpeed: 49, ghostSpeed: 50 },
    { distance: 100, mySpeed: 53, ghostSpeed: 55 }
  ]
};

const initialAiInsight: AiCoachInsight = {
  title: 'Optimización de Trazada en Sector 2 (Chicana S)',
  category: 'FRENADA',
  summary: 'Estás frenando 4 metros antes en la entrada de la Chicana S. Puedes ganar hasta 0.22s en tu próxima vuelta.',
  impactTime: '-0.22s',
  detailedTip: 'Al aproximarte al vértice de TRK-01 S2, mantén el acelerador al 100% durante 0.3 segundos adicionales antes de soltar el gas. Entra abriendo la dirección para cortar el segundo vértice con mayor aceleración de salida.',
  circuitTip: 'La paridad del chasis Zero-1 en PETG tiene excelente tracción lateral en esta zona: confía en el agarre del tren delantero.'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ScreenTab>('cockpit');
  const [isAccelerating, setIsAccelerating] = useState<boolean>(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [tournaments, setTournaments] = useState<Tournament[]>(defaultTournaments);
  const [pilotProfile, setPilotProfile] = useState<PilotProfile>(initialPilot);
  const [ghostData] = useState<GhostComparison>(initialGhost);
  const [aiCoachInsight] = useState<AiCoachInsight>(initialAiInsight);

  const [telemetry, setTelemetry] = useState<TelemetryData>({
    speed: 44.8,
    rpm: 5400,
    maxRpm: 9200,
    gear: 2,
    throttlePercent: 78,
    delta: -0.28,
    currentLap: 4,
    totalLaps: 10,
    position: 2,
    totalDrivers: 16,
    bestLapTime: '34.215s',
    currentLapTime: '23.410s',
    fpvCamera: 'CAM 1 - ON-BOARD',
    flag: 'GREEN',
    latencyMs: 11,
    signalStrength: 98,
  });

  // Dynamic Telemetry Loop simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => {
        let newSpeed = prev.speed;
        let newRpm = prev.rpm;
        let newThrottle = prev.throttlePercent;

        if (isAccelerating) {
          newThrottle = Math.min(100, prev.throttlePercent + 4);
          newSpeed = Math.min(58.5, prev.speed + 0.8);
          newRpm = Math.min(9100, prev.rpm + 220);
        } else {
          // Dynamic realistic racing fluctuation
          const speedFluctuation = (Math.random() - 0.48) * 0.9;
          newSpeed = Math.max(36.0, Math.min(55.2, prev.speed + speedFluctuation));
          newRpm = Math.max(3800, Math.min(8900, Math.round(newSpeed * 155 + (Math.random() * 200 - 100))));
          newThrottle = Math.max(45, Math.min(95, Math.round((newSpeed / 58) * 100)));
        }

        const calculatedGear = newRpm > 7200 ? 3 : newRpm > 4500 ? 2 : 1;
        const newDelta = parseFloat((prev.delta + (Math.random() - 0.52) * 0.04).toFixed(2));
        const newLatency = Math.floor(9 + Math.random() * 5); // 9-13ms

        return {
          ...prev,
          speed: parseFloat(newSpeed.toFixed(1)),
          rpm: newRpm,
          gear: calculatedGear,
          throttlePercent: newThrottle,
          delta: newDelta,
          latencyMs: newLatency,
        };
      });
    }, 150);

    return () => clearInterval(interval);
  }, [isAccelerating]);

  const cycleCamera = () => {
    setTelemetry((prev) => {
      const nextCam =
        prev.fpvCamera === 'CAM 1 - ON-BOARD'
          ? 'CAM 2 - CHICANE'
          : prev.fpvCamera === 'CAM 2 - CHICANE'
          ? 'CAM 3 - OVERVIEW'
          : 'CAM 1 - ON-BOARD';
      return { ...prev, fpvCamera: nextCam };
    });
  };

  const setFlag = (flag: RaceFlag) => {
    setTelemetry((prev) => ({ ...prev, flag }));
  };

  const registerForTournament = (tournamentId: string, pilotData: { nick: string; team: string; category: string }) => {
    setTournaments((prev) =>
      prev.map((t) => {
        if (t.id === tournamentId) {
          return {
            ...t,
            registeredCount: Math.min(t.maxCapacity, t.registeredCount + 1),
            isRegistered: true,
          };
        }
        return t;
      })
    );
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        telemetry,
        setTelemetry,
        tournaments,
        registerForTournament,
        pilotProfile,
        ghostData,
        aiCoachInsight,
        isAiModalOpen,
        setIsAiModalOpen,
        cycleCamera,
        setFlag,
        isAccelerating,
        setIsAccelerating,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
