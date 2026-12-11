import React, { useState } from 'react';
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
  Shield,
  Award,
  Flame,
  Medal,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react-native';

export const PilotPassportScreen: React.FC = () => {
  const { pilotProfile } = useApp();
  const [filter, setFilter] = useState<'elo' | 'tiempos' | 'victorias'>('elo');

  const leaderboardRows = [
    { pos: '01', nick: 'CyberRacer_X', team: 'Redline Dynamics', elo: 1250, record: '34.215s', wins: 18, isMe: true },
    { pos: '02', nick: 'ApexKitten', team: 'Ghost Racing', elo: 1180, record: '34.890s', wins: 14, isMe: false },
    { pos: '03', nick: 'Vortex_JP', team: 'Neón Drivers', elo: 1090, record: '35.012s', wins: 11, isMe: false },
    { pos: '04', nick: 'DriftKing99', team: 'Apex Factory', elo: 980, record: '35.400s', wins: 8, isMe: false },
    { pos: '05', nick: 'TelemetryPro', team: 'Independent', elo: 920, record: '35.810s', wins: 6, isMe: false },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 1. PILOT DIGITAL PASSPORT CARD */}
      <View style={styles.passportCard}>
        <View style={styles.passportHeader}>
          <View style={styles.passportAvatar}>
            <User size={28} color="#00f3ff" />
          </View>
          <View style={styles.passportIdentity}>
            <Text style={styles.pilotNick}>{pilotProfile.gamertag}</Text>
            <Text style={styles.pilotTeam}>{pilotProfile.team} // BOGOTÁ</Text>
            <View style={styles.rankTierBadge}>
              <Flame size={12} color={COLORS.neonRed} />
              <Text style={styles.rankTierText}>{pilotProfile.rankTitle}</Text>
            </View>
          </View>
          <View style={styles.eloBadge}>
            <Text style={styles.eloLabel}>PUNTOS ELO</Text>
            <Text style={styles.eloNumber}>{pilotProfile.eloRating}</Text>
          </View>
        </View>

        {/* Trophy Showcase */}
        <View style={styles.trophyShelf}>
          <View style={styles.trophyItem}>
            <Text style={styles.trophyEmoji}>🥇</Text>
            <Text style={styles.trophyCount}>{pilotProfile.goldTrophies}</Text>
            <Text style={styles.trophyLabel}>OROS</Text>
          </View>
          <View style={styles.trophyDivider} />
          <View style={styles.trophyItem}>
            <Text style={styles.trophyEmoji}>🥈</Text>
            <Text style={styles.trophyCount}>{pilotProfile.silverTrophies}</Text>
            <Text style={styles.trophyLabel}>PLATAS</Text>
          </View>
          <View style={styles.trophyDivider} />
          <View style={styles.trophyItem}>
            <Text style={styles.trophyEmoji}>🥉</Text>
            <Text style={styles.trophyCount}>{pilotProfile.bronzeTrophies}</Text>
            <Text style={styles.trophyLabel}>BRONCES</Text>
          </View>
        </View>
      </View>

      {/* 2. CAREER METRICS GRID */}
      <View style={styles.metricsGrid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>CARRERAS DISPUTADAS</Text>
          <Text style={styles.metricValue}>{pilotProfile.totalRaces}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>VICTORIAS TOTALES</Text>
          <Text style={[styles.metricValue, { color: COLORS.neonRed }]}>{pilotProfile.wins}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>PODIOS LOGRADOS</Text>
          <Text style={[styles.metricValue, { color: '#00f3ff' }]}>{pilotProfile.podiums}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>WIN RATE %</Text>
          <Text style={[styles.metricValue, { color: '#10b981' }]}>{pilotProfile.winRate}</Text>
        </View>
      </View>

      {/* 3. GLOBAL LAN LEADERBOARD */}
      <View style={styles.leaderboardSection}>
        <Text style={styles.sectionTitle}>// CLASIFICACIÓN OFICIAL LAN BOGOTÁ</Text>

        <View style={styles.filterTabs}>
          <TouchableOpacity
            style={[styles.filterBtn, filter === 'elo' && styles.filterBtnActive]}
            onPress={() => setFilter('elo')}
          >
            <Text style={[styles.filterBtnText, filter === 'elo' && styles.filterBtnTextActive]}>
              Top Puntos ELO
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, filter === 'tiempos' && styles.filterBtnActive]}
            onPress={() => setFilter('tiempos')}
          >
            <Text style={[styles.filterBtnText, filter === 'tiempos' && styles.filterBtnTextActive]}>
              Récords Vuelta
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterBtn, filter === 'victorias' && styles.filterBtnActive]}
            onPress={() => setFilter('victorias')}
          >
            <Text style={[styles.filterBtnText, filter === 'victorias' && styles.filterBtnTextActive]}>
              Victorias
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tableCard}>
          {leaderboardRows.map((row) => (
            <View
              key={row.pos}
              style={[
                styles.tableRow,
                row.isMe && styles.myTableRow,
              ]}
            >
              <View style={styles.posCol}>
                <Text
                  style={[
                    styles.posText,
                    row.pos === '01' && styles.goldPos,
                    row.pos === '02' && styles.silverPos,
                    row.pos === '03' && styles.bronzePos,
                  ]}
                >
                  #{row.pos}
                </Text>
              </View>

              <View style={styles.driverCol}>
                <Text style={styles.driverNick}>
                  {row.nick} {row.isMe ? '(TÚ)' : ''}
                </Text>
                <Text style={styles.driverTeam}>{row.team}</Text>
              </View>

              <View style={styles.statCol}>
                {filter === 'elo' && (
                  <Text style={styles.primaryStat}>{row.elo} PTS</Text>
                )}
                {filter === 'tiempos' && (
                  <Text style={[styles.primaryStat, { color: '#00f3ff' }]}>{row.record}</Text>
                )}
                {filter === 'victorias' && (
                  <Text style={[styles.primaryStat, { color: COLORS.neonRed }]}>{row.wins} WINS</Text>
                )}
              </View>
            </View>
          ))}
        </View>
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
  passportCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.4)',
    borderRadius: 10,
    padding: 16,
    gap: 14,
  },
  passportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  passportAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 243, 255, 0.1)',
    borderWidth: 1,
    borderColor: '#00f3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  passportIdentity: {
    flex: 1,
    gap: 2,
  },
  pilotNick: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  pilotTeam: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
  rankTierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  rankTierText: {
    color: COLORS.neonRed,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  eloBadge: {
    backgroundColor: '#111116',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  eloLabel: {
    color: COLORS.textMuted,
    fontSize: 8,
    fontWeight: '800',
  },
  eloNumber: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  trophyShelf: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#121217',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
  },
  trophyItem: {
    alignItems: 'center',
  },
  trophyEmoji: {
    fontSize: 18,
  },
  trophyCount: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 2,
  },
  trophyLabel: {
    color: COLORS.textMuted,
    fontSize: 8,
    fontWeight: '800',
  },
  trophyDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.borderDark,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 12,
  },
  metricLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  },
  leaderboardSection: {
    gap: 10,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  filterTabs: {
    flexDirection: 'row',
    gap: 6,
  },
  filterBtn: {
    flex: 1,
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 4,
  },
  filterBtnActive: {
    borderColor: COLORS.neonRed,
    backgroundColor: 'rgba(215, 15, 35, 0.15)',
  },
  filterBtnText: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '800',
  },
  filterBtnTextActive: {
    color: '#ffffff',
    fontWeight: '900',
  },
  tableCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  myTableRow: {
    backgroundColor: 'rgba(215, 15, 35, 0.08)',
    borderLeftWidth: 3,
    borderLeftColor: COLORS.neonRed,
  },
  posCol: {
    width: 36,
  },
  posText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '900',
  },
  goldPos: {
    color: '#f59e0b',
  },
  silverPos: {
    color: '#d1d5db',
  },
  bronzePos: {
    color: '#d97706',
  },
  driverCol: {
    flex: 1,
  },
  driverNick: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  driverTeam: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '600',
  },
  statCol: {
    alignItems: 'flex-end',
  },
  primaryStat: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '900',
  },
});
