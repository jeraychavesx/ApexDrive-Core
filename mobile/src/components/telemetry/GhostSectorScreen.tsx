import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import {
  Sparkles,
  TrendingDown,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react-native';

export const GhostSectorScreen: React.FC = () => {
  const { ghostData, aiCoachInsight, setIsAiModalOpen } = useApp();

  const getStatusColor = (status: 'purple' | 'green' | 'yellow') => {
    switch (status) {
      case 'purple':
        return '#a855f7'; // Purple record
      case 'green':
        return '#10b981'; // Green PB
      case 'yellow':
        return '#f59e0b'; // Yellow
      default:
        return COLORS.textMuted;
    }
  };

  const getStatusLabel = (status: 'purple' | 'green' | 'yellow') => {
    switch (status) {
      case 'purple':
        return 'RÉCORD SESIÓN';
      case 'green':
        return 'MEJOR PERSONAL';
      case 'yellow':
        return 'SIN MEJORA';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 1. GHOST COMPARISON HEADER */}
      <View style={styles.ghostHeaderCard}>
        <View style={styles.circuitBadge}>
          <Text style={styles.circuitId}>{ghostData.circuitId}</Text>
          <Text style={styles.circuitName}>{ghostData.circuitName}</Text>
        </View>

        <View style={styles.deltaCompareRow}>
          <View style={styles.timeColumn}>
            <Text style={styles.timeLabel}>TU VUELTA</Text>
            <Text style={styles.myTimeVal}>{ghostData.myLapTime}</Text>
          </View>

          <View style={styles.vsBadge}>
            <Text style={styles.vsText}>VS GHOST</Text>
            <Text style={styles.deltaVal}>{ghostData.deltaOverall}</Text>
          </View>

          <View style={styles.timeColumn}>
            <Text style={styles.timeLabel}>RÉCORD OBJETIVO</Text>
            <Text style={styles.targetTimeVal}>{ghostData.targetLapTime}</Text>
          </View>
        </View>
      </View>

      {/* 2. SECTORES S1 / S2 / S3 (F1 COLOR CODING) */}
      <View style={styles.sectionBlock}>
        <Text style={styles.sectionTitle}>// ANÁLISIS DE SECTORES CRONOMETRADOS</Text>

        <View style={styles.sectorsList}>
          {ghostData.sectors.map((sec) => {
            const color = getStatusColor(sec.status);
            return (
              <View
                key={sec.sector}
                style={[styles.sectorCard, { borderLeftColor: color, borderLeftWidth: 4 }]}
              >
                <View style={styles.sectorTopRow}>
                  <View style={styles.sectorIdBadge}>
                    <Text style={styles.sectorIdText}>{sec.sector}</Text>
                  </View>
                  <Text style={styles.sectorNameText}>{sec.name}</Text>
                  <View style={[styles.statusTag, { backgroundColor: `${color}20`, borderColor: color }]}>
                    <Text style={[styles.statusTagText, { color }]}>
                      {getStatusLabel(sec.status)}
                    </Text>
                  </View>
                </View>

                <View style={styles.sectorTimesGrid}>
                  <View style={styles.sectorStat}>
                    <Text style={styles.statMiniLabel}>ACTUAL</Text>
                    <Text style={[styles.statVal, { color }]}>{sec.current.toFixed(2)}s</Text>
                  </View>
                  <View style={styles.sectorStat}>
                    <Text style={styles.statMiniLabel}>MEJOR PERSONAL</Text>
                    <Text style={styles.statVal}>{sec.personalBest.toFixed(2)}s</Text>
                  </View>
                  <View style={styles.sectorStat}>
                    <Text style={styles.statMiniLabel}>RÉCORD PISTA</Text>
                    <Text style={[styles.statVal, { color: '#a855f7' }]}>{sec.recordBest.toFixed(2)}s</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* 3. SPEED COMPARISON GRAPH BAR */}
      <View style={styles.graphCard}>
        <Text style={styles.sectionTitle}>// CURVA DE VELOCIDAD TELEMETRÍA (GHOST DELTA)</Text>
        <View style={styles.graphContainer}>
          {ghostData.speedPoints.map((point, index) => {
            const heightPercent = (point.mySpeed / 60) * 100;
            const ghostHeight = (point.ghostSpeed / 60) * 100;
            return (
              <View key={index} style={styles.graphBarCol}>
                <View style={styles.barPair}>
                  {/* Ghost Bar */}
                  <View
                    style={[
                      styles.ghostBar,
                      { height: `${ghostHeight}%` },
                    ]}
                  />
                  {/* My Speed Bar */}
                  <View
                    style={[
                      styles.myBar,
                      { height: `${heightPercent}%` },
                    ]}
                  />
                </View>
                <Text style={styles.graphDistText}>{point.distance}m</Text>
              </View>
            );
          })}
        </View>
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: COLORS.neonRed }]} />
            <Text style={styles.legendText}>Tu Telemetría (KM/H)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#a855f7' }]} />
            <Text style={styles.legendText}>Ghost Record (KM/H)</Text>
          </View>
        </View>
      </View>

      {/* 4. AI COACH TELEMETRY CARD */}
      <TouchableOpacity
        style={styles.aiCoachCard}
        onPress={() => setIsAiModalOpen(true)}
        activeOpacity={0.9}
      >
        <View style={styles.aiCardHeader}>
          <View style={styles.aiIconBadge}>
            <Sparkles size={18} color="#00f3ff" />
          </View>
          <View style={styles.aiHeaderText}>
            <Text style={styles.aiLabel}>APEX AI TELEMETRY COACH</Text>
            <Text style={styles.aiTitle}>{aiCoachInsight.title}</Text>
          </View>
          <View style={styles.impactBadge}>
            <Text style={styles.impactText}>{aiCoachInsight.impactTime}</Text>
          </View>
        </View>

        <Text style={styles.aiSummary}>{aiCoachInsight.summary}</Text>

        <View style={styles.aiActionRow}>
          <Text style={styles.aiActionText}>Ver recomendación técnica detallada</Text>
          <ArrowRight size={14} color="#00f3ff" />
        </View>
      </TouchableOpacity>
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
  ghostHeaderCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 16,
  },
  circuitBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  circuitId: {
    backgroundColor: 'rgba(215, 15, 35, 0.2)',
    color: COLORS.neonRed,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 10,
    fontWeight: '900',
    borderWidth: 1,
    borderColor: COLORS.neonRed,
  },
  circuitName: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  deltaCompareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#121217',
    padding: 12,
    borderRadius: 6,
  },
  timeColumn: {
    alignItems: 'center',
  },
  timeLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  myTimeVal: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  targetTimeVal: {
    color: '#a855f7',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  vsBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  vsText: {
    color: '#f59e0b',
    fontSize: 8,
    fontWeight: '900',
  },
  deltaVal: {
    color: '#f59e0b',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 2,
  },
  sectionBlock: {
    gap: 8,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sectorsList: {
    gap: 8,
  },
  sectorCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 6,
    padding: 12,
  },
  sectorTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectorIdBadge: {
    backgroundColor: '#23232b',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  sectorIdText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
  },
  sectorNameText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    flex: 1,
    marginLeft: 8,
  },
  statusTag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
  },
  statusTagText: {
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  sectorTimesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#121217',
    padding: 8,
    borderRadius: 4,
  },
  sectorStat: {
    alignItems: 'center',
  },
  statMiniLabel: {
    color: COLORS.textMuted,
    fontSize: 8,
    fontWeight: '700',
    marginBottom: 2,
  },
  statVal: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  graphCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
  },
  graphContainer: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
    paddingBottom: 6,
  },
  graphBarCol: {
    alignItems: 'center',
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  barPair: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
    height: '80%',
  },
  myBar: {
    width: 6,
    backgroundColor: COLORS.neonRed,
    borderRadius: 2,
  },
  ghostBar: {
    width: 6,
    backgroundColor: '#a855f7',
    borderRadius: 2,
  },
  graphDistText: {
    color: COLORS.textMuted,
    fontSize: 8,
    marginTop: 4,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },
  aiCoachCard: {
    backgroundColor: 'rgba(0, 243, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.3)',
    borderRadius: 8,
    padding: 14,
    gap: 10,
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 243, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#00f3ff',
  },
  aiHeaderText: {
    flex: 1,
  },
  aiLabel: {
    color: '#00f3ff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  aiTitle: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 1,
  },
  impactBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#10b981',
  },
  impactText: {
    color: '#10b981',
    fontSize: 11,
    fontWeight: '900',
  },
  aiSummary: {
    color: '#c0c5ca',
    fontSize: 11,
    lineHeight: 16,
  },
  aiActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  aiActionText: {
    color: '#00f3ff',
    fontSize: 11,
    fontWeight: '800',
  },
});
