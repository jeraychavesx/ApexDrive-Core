/**
 * ApexDrive Core - Physics & RC Telemetry Simulator
 * Simula la física de carrera en tiempo real de un chasis Zero-1 PETG
 * con motor brushless 3500KV, batería 2S LiPo y transmisión secuencial.
 */

class TelemetrySimulator {
  constructor() {
    this.isActive = true;
    this.currentGear = 3;
    this.speed = 48.0; // km/h
    this.rpm = 5400;   // RPM
    this.throttle = 75; // %
    this.brake = 0;    // %
    this.batteryVoltage = 8.12; // Volts (2S LiPo)
    this.batteryPct = 88;
    this.escTemp = 42.5; // °C
    this.motorTemp = 48.0; // °C
    this.lateralG = 0.42;

    // Track progression & timing
    this.trackLength = 450; // Metros
    this.trackDistance = 120.0; // Posición actual en metros
    this.lapNumber = 3;
    this.lapStartTime = Date.now();
    this.currentLapTimeMs = 0;

    // Sectores
    this.sector1Length = 140;
    this.sector2Length = 290;
    this.currentSector = 1;

    // Tiempos de sector actuales
    this.currentS1Time = 0;
    this.currentS2Time = 0;
    this.currentS3Time = 0;

    // Referencias Ghost
    this.ghostS1 = 12.45;
    this.ghostS2 = 14.82;
    this.ghostS3 = 14.55;

    // Deltas
    this.deltaS1 = -0.21;
    this.deltaS2 = +0.14;
    this.deltaS3 = -0.08;
    this.totalDelta = -0.15;

    // Boost timer
    this.boostActive = false;
    this.boostEndTime = 0;
  }

  // Activa el modo Nitro/Boost por 3 segundos
  triggerBoost() {
    this.boostActive = true;
    this.boostEndTime = Date.now() + 3000;
    this.throttle = 100;
  }

  // Actualiza la física del auto (llamado a 20Hz - 60Hz)
  update(deltaTimeSeconds = 0.05) {
    if (!this.isActive) return this.getTelemetryFrame();

    const now = Date.now();
    if (this.boostActive && now >= this.boostEndTime) {
      this.boostActive = false;
    }

    // Comportamiento de pista según sector
    let targetSpeed = 65.0;
    let targetThrottle = 80;
    let targetBrake = 0;

    // Simulación de curvas y rectas
    if (this.trackDistance < 60) {
      // Recta inicial
      targetSpeed = this.boostActive ? 86.5 : 78.0;
      targetThrottle = 100;
      this.currentSector = 1;
    } else if (this.trackDistance < 140) {
      // Horquilla Sector 1
      targetSpeed = 38.0;
      targetThrottle = 35;
      targetBrake = 65;
      this.currentSector = 1;
    } else if (this.trackDistance < 220) {
      // Aceleración y Eses Sector 2
      targetSpeed = 62.0;
      targetThrottle = 75;
      this.currentSector = 2;
    } else if (this.trackDistance < 290) {
      // Curva cerrada Sector 2
      targetSpeed = 44.0;
      targetThrottle = 50;
      targetBrake = 40;
      this.currentSector = 2;
    } else if (this.trackDistance < 390) {
      // Recta trasera Sector 3
      targetSpeed = this.boostActive ? 87.0 : 82.5;
      targetThrottle = 100;
      this.currentSector = 3;
    } else {
      // Curva final de entrada a meta
      targetSpeed = 52.0;
      targetThrottle = 60;
      this.currentSector = 3;
    }

    // Suavizado e inercia física
    const accelRate = this.boostActive ? 18.0 : 10.0;
    if (this.speed < targetSpeed) {
      this.speed += accelRate * deltaTimeSeconds;
    } else {
      this.speed -= 14.0 * deltaTimeSeconds;
    }

    this.throttle += (targetThrottle - this.throttle) * 0.15;
    this.brake += (targetBrake - this.brake) * 0.2;

    // Calcular marcha óptima y RPM según velocidad
    if (this.speed < 20) {
      this.currentGear = 1;
      this.rpm = 2500 + (this.speed / 20) * 5500;
    } else if (this.speed < 38) {
      this.currentGear = 2;
      this.rpm = 3800 + ((this.speed - 20) / 18) * 4800;
    } else if (this.speed < 55) {
      this.currentGear = 3;
      this.rpm = 4200 + ((this.speed - 38) / 17) * 4400;
    } else if (this.speed < 70) {
      this.currentGear = 4;
      this.rpm = 4800 + ((this.speed - 55) / 15) * 4000;
    } else if (this.speed < 82) {
      this.currentGear = 5;
      this.rpm = 5400 + ((this.speed - 70) / 12) * 3400;
    } else {
      this.currentGear = 6;
      this.rpm = 6200 + ((this.speed - 82) / 8) * 2800;
    }

    // Ruido físico leve realista
    this.rpm += (Math.random() - 0.5) * 80;
    this.rpm = Math.max(1200, Math.min(9200, Math.round(this.rpm)));

    // Avance por la pista
    const metersPerSecond = (this.speed * 1000) / 3600;
    this.trackDistance += metersPerSecond * deltaTimeSeconds;

    // Cronómetro de vuelta
    this.currentLapTimeMs = now - this.lapStartTime;

    // Cruce de meta (Nueva vuelta)
    if (this.trackDistance >= this.trackLength) {
      this.trackDistance = 0;
      this.lapNumber += 1;
      this.lapStartTime = now;
      this.currentLapTimeMs = 0;
      // Generar variaciones leves en deltas de sector
      this.deltaS1 = +(Math.random() * 0.4 - 0.25).toFixed(2);
      this.deltaS2 = +(Math.random() * 0.4 - 0.18).toFixed(2);
      this.deltaS3 = +(Math.random() * 0.3 - 0.15).toFixed(2);
      this.totalDelta = +(this.deltaS1 + this.deltaS2 + this.deltaS3).toFixed(2);
    }

    // Consumo leve de batería y temperatura
    this.batteryVoltage = Math.max(7.2, +(this.batteryVoltage - 0.00005).toFixed(3));
    this.batteryPct = Math.max(10, Math.round(((this.batteryVoltage - 7.0) / (8.4 - 7.0)) * 100));
    this.escTemp = Math.min(65.0, +(42.0 + (this.speed / 85.0) * 12.0 + (Math.random() * 0.4)).toFixed(1));
    this.motorTemp = Math.min(75.0, +(46.0 + (this.speed / 85.0) * 16.0 + (Math.random() * 0.4)).toFixed(1));
    this.lateralG = +((Math.sin(this.trackDistance / 30) * 1.2) + (Math.random() * 0.1 - 0.05)).toFixed(2);

    return this.getTelemetryFrame();
  }

  formatLapTime(ms) {
    const totalSeconds = ms / 1000;
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    const millis = Math.floor((ms % 1000) / 10);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(millis).padStart(2, '0')}`;
  }

  getTelemetryFrame() {
    return {
      timestamp: Date.now(),
      status: "ONLINE_LAN",
      latencyMs: 11,
      vehicle: {
        chassis: "Zero-1 Modular PETG",
        callsign: "KAIZEN-01",
        rfChannel: "CH-R1 (5658 MHz)"
      },
      telemetry: {
        speedKmH: Math.round(this.speed * 10) / 10,
        rpm: this.rpm,
        gear: this.currentGear,
        throttlePct: Math.round(this.throttle),
        brakePct: Math.round(this.brake),
        boostActive: this.boostActive,
        batteryVoltage: this.batteryVoltage,
        batteryPct: this.batteryPct,
        escTempC: this.escTemp,
        motorTempC: this.motorTemp,
        lateralG: this.lateralG
      },
      timing: {
        lapNumber: this.lapNumber,
        lapTimeFormatted: this.formatLapTime(this.currentLapTimeMs),
        lapTimeMs: this.currentLapTimeMs,
        bestLapFormatted: "00:41.820",
        trackDistanceMeters: Math.round(this.trackDistance),
        trackProgressPct: Math.round((this.trackDistance / this.trackLength) * 100),
        currentSector: this.currentSector,
        deltas: {
          s1: this.deltaS1,
          s2: this.deltaS2,
          s3: this.deltaS3,
          total: this.totalDelta
        }
      }
    };
  }
}

module.exports = new TelemetrySimulator();
