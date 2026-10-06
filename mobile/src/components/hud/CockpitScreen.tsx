import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import {
  Video,
  Zap,
  Flag,
  RotateCw,
  Eye,
  ShieldAlert,
  Flame,
} from 'lucide-react-native';

export const CockpitScreen: React.FC = () => {
  const {
    telemetry,
    cycleCamera,
    setFlag,
    isAccelerating,
    setIsAccelerating,
  } = useApp();

  const maxLeds = 8;
  const activeLedsCount = Math.min(
    maxLeds,
    Math.floor((telemetry.rpm / telemetry.maxRpm) * maxLeds)
  );

  const getLedColor = (index: number) => {
    if (index < 3) return '#10b981'; // Green
    if (index < 5) return '#f59e0b'; // Yellow
    if (index < 7) return '#d70f23'; // Red
    return '#a855f7'; // Purple Overrev / Shift
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 1. SECCIÓN RPM & SHIFT LIGHTS */}
      <View style={styles.hudCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardHeaderLabel}>// ENGINE TELEMETRY & TACHOMETER</Text>
          <Text style={styles.gearText}>GEAR {telemetry.gear}</Text>
        </View>

        <View style={styles.shiftBarContainer}>
          {Array.from({ length: maxLeds }).map((_, idx) => {
            const isActive = idx < activeLedsCount;
            const ledColor = getLedColor(idx);
            return (
              <View
                key={idx}
                style={[
                  styles.ledSlot,
                  isActive
                    ? {
                        backgroundColor: ledColor,
                        shadowColor: ledColor,
                        shadowOffset: { width: 0, height: 0 },
                        shadowOpacity: 0.9,
                        shadowRadius: 8,
                        elevation: 5,
                      }
                    : styles.ledInactive,
                ]}
              />
            );
          })}
        </View>

        <View style={styles.rpmMetaRow}>
          <Text style={styles.rpmNumber}>{telemetry.rpm.toString().padStart(4, '0')}</Text>
          <Text style={styles.rpmUnit}>RPM / PEAK 9200</Text>
          <View style={styles.throttleBadge}>
            <Text style={styles.throttleText}>PWM: {telemetry.throttlePercent}%</Text>
          </View>
        </View>
      </View>

      {/* 2. VELOCIDAD DIGITAL & DELTA DE POSICIÓN */}
      <View style={styles.statsRow}>
        {/* Velocímetro */}
        <View style={[styles.statBox, styles.speedBox]}>
          <Text style={styles.statBoxLabel}>VELOCIDAD</Text>
          <View style={styles.speedDisplay}>
            <Text style={styles.speedNumber}>{telemetry.speed}</Text>
            <Text style={styles.speedUnit}>KM/H</Text>
          </View>
          <View style={styles.speedSubBar}>
            <View
              style={[
                styles.speedSubFill,
                { width: `${Math.min(100, (telemetry.speed / 60) * 100)}%` },
              ]}
            />
          </View>
        </View>

        {/* Posición & Delta */}
        <View style={[styles.statBox, styles.positionBox]}>
          <Text style={styles.statBoxLabel}>POSICIÓN EN PISTA</Text>
          <View style={styles.posDisplay}>
            <Text style={styles.posNumber}>P{telemetry.position}</Text>
            <Text style={styles.posTotal}>/ {telemetry.totalDrivers}</Text>
          </View>
          <View
            style={[
              styles.deltaBadge,
              {
                backgroundColor:
                  telemetry.delta <= 0
                    ? 'rgba(16, 185, 129, 0.15)'
                    : 'rgba(239, 68, 68, 0.15)',
                borderColor: telemetry.delta <= 0 ? '#10b981' : '#ef4444',
              },
            ]}
          >
            <Text
              style={[
                styles.deltaText,
                { color: telemetry.delta <= 0 ? '#10b981' : '#ef4444' },
              ]}
            >
              DELTA: {telemetry.delta > 0 ? `+${telemetry.delta}s` : `${telemetry.delta}s`}
            </Text>
          </View>
        </View>
      </View>

      {/* 3. TRANSMISIÓN FPV EN VIVO / MODO ESPECTADOR */}
      <View style={styles.fpvCard}>
        <View style={styles.fpvHeader}>
          <View style={styles.fpvLiveIndicator}>
            <View style={styles.pulseLive} />
            <Text style={styles.fpvLiveText}>{telemetry.fpvCamera}</Text>
          </View>
          <TouchableOpacity
            style={styles.switchCamBtn}
            onPress={cycleCamera}
            activeOpacity={0.8}
          >
            <RotateCw size={13} color="#00f3ff" />
            <Text style={styles.switchCamText}>CAMBIAR CÁMARA</Text>
          </TouchableOpacity>
        </View>

        {/* Video Simulation Box */}
        <View style={styles.videoSimulation}>
          <View style={styles.scanlines} />
          <View style={styles.fpvOverlayText}>
            <Text style={styles.watermarkApex}>APEXDRIVE LIVE FEED // 120 FPS</Text>
            <Text style={styles.watermarkLap}>
              VUELTA {telemetry.currentLap} / {telemetry.totalLaps} — MEJOR: {telemetry.bestLapTime}
            </Text>
          </View>

          {/* Center Spectator Crosshair Badge */}
          <View style={styles.spectatorBadge}>
            <Eye size={14} color="#ffffff" />
            <Text style={styles.spectatorText}>248 ESPECTADORES LAN</Text>
          </View>
        </View>
      </View>

      {/* 4. CONTROL DE BANDERAS OFICIALES (E-SPORTS STEWARDS) */}
      <View style={styles.flagControlCard}>
        <Text style={styles.flagCardTitle}>// ESTADO DE CARRERA & BANDERAS OFICIALES</Text>
        <View style={styles.flagButtonRow}>
          <TouchableOpacity
            style={[
              styles.flagBtn,
              styles.flagGreen,
              telemetry.flag === 'GREEN' && styles.flagBtnActive,
            ]}
            onPress={() => setFlag('GREEN')}
            activeOpacity={0.8}
          >
            <Text style={styles.flagBtnLabel}>🟢 VERDE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.flagBtn,
              styles.flagYellow,
              telemetry.flag === 'YELLOW' && styles.flagBtnActive,
            ]}
            onPress={() => setFlag('YELLOW')}
            activeOpacity={0.8}
          >
            <Text style={styles.flagBtnLabel}>🟡 AMARILLA</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.flagBtn,
              styles.flagCheckered,
              telemetry.flag === 'CHECKERED' && styles.flagBtnActive,
            ]}
            onPress={() => setFlag('CHECKERED')}
            activeOpacity={0.8}
          >
            <Text style={styles.flagBtnLabel}>🏁 CUADROS</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 5. BOTÓN INTERACTIVO DE SIMULACIÓN DE GAS (HOLD TO ACCELERATE) */}
      <View style={styles.boostSection}>
        <TouchableOpacity
          style={[styles.boostButton, isAccelerating && styles.boostButtonActive]}
          onPressIn={() => setIsAccelerating(true)}
          onPressOut={() => setIsAccelerating(false)}
          activeOpacity={0.9}
        >
          <Flame size={20} color="#ffffff" />
          <Text style={styles.boostButtonText}>
            {isAccelerating ? '¡OVERDRIVE ACTIVADO (9200 RPM)!' : 'MANTÉN PRESIONADO PARA ACELERAR'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.boostHelpText}>
          Prueba de telemetría dinámica: eleva las RPM y la velocidad del HUD en tiempo real.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  hudCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardHeaderLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  gearText: {
    color: COLORS.neonRed,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  shiftBarContainer: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  ledSlot: {
    flex: 1,
    height: 14,
    borderRadius: 3,
  },
  ledInactive: {
    backgroundColor: '#222228',
    opacity: 0.5,
  },
  rpmMetaRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  rpmNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 2,
    fontFamily: Platform.OS === 'web' ? 'Orbitron, Montserrat' : 'monospace',
  },
  rpmUnit: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  throttleBadge: {
    backgroundColor: 'rgba(215, 15, 35, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(215, 15, 35, 0.4)',
  },
  throttleText: {
    color: COLORS.neonRed,
    fontSize: 10,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
  },
  speedBox: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.neonRed,
  },
  positionBox: {
    borderLeftWidth: 3,
    borderLeftColor: '#00f3ff',
  },
  statBoxLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 6,
  },
  speedDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  speedNumber: {
    fontSize: 32,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 1,
  },
  speedUnit: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.neonRed,
  },
  speedSubBar: {
    height: 3,
    backgroundColor: '#262630',
    borderRadius: 2,
    marginTop: 8,
    overflow: 'hidden',
  },
  speedSubFill: {
    height: '100%',
    backgroundColor: COLORS.neonRed,
  },
  posDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  posNumber: {
    fontSize: 30,
    fontWeight: '900',
    color: '#ffffff',
  },
  posTotal: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  deltaBadge: {
    marginTop: 8,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  deltaText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  fpvCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    overflow: 'hidden',
  },
  fpvHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#121217',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  fpvLiveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseLive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.neonRed,
  },
  fpvLiveText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  switchCamBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0, 243, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#00f3ff',
  },
  switchCamText: {
    color: '#00f3ff',
    fontSize: 9,
    fontWeight: '800',
  },
  videoSimulation: {
    height: 180,
    backgroundColor: '#07070a',
    position: 'relative',
    justifyContent: 'space-between',
    padding: 12,
  },
  scanlines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 243, 255, 0.03)',
  },
  fpvOverlayText: {
    zIndex: 2,
  },
  watermarkApex: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  watermarkLap: {
    color: COLORS.neonRed,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  spectatorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    gap: 5,
    zIndex: 2,
  },
  spectatorText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '700',
  },
  flagControlCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
  },
  flagCardTitle: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
  },
  flagButtonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  flagBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    backgroundColor: '#1b1b22',
  },
  flagGreen: {
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  flagYellow: {
    borderColor: 'rgba(245, 158, 11, 0.4)',
  },
  flagCheckered: {
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  flagBtnActive: {
    backgroundColor: 'rgba(215, 15, 35, 0.2)',
    borderColor: COLORS.neonRed,
    borderWidth: 2,
  },
  flagBtnLabel: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  boostSection: {
    alignItems: 'center',
  },
  boostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.neonRed,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 8,
    gap: 8,
    shadowColor: COLORS.neonRed,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  boostButtonActive: {
    backgroundColor: '#ff1a35',
    transform: [{ scale: 0.98 }],
  },
  boostButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  boostHelpText: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 6,
  },
});
