import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import { Sparkles, Radio, Wifi } from 'lucide-react-native';

export const HeaderHUD: React.FC = () => {
  const { telemetry, setIsAiModalOpen } = useApp();

  const getFlagColor = () => {
    switch (telemetry.flag) {
      case 'GREEN':
        return '#10b981';
      case 'YELLOW':
        return '#f59e0b';
      case 'RED':
        return '#ef4444';
      case 'CHECKERED':
        return '#ffffff';
      default:
        return '#10b981';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoMain}>APEX</Text>
          <Text style={styles.logoSub}>DRIVE</Text>
        </View>

        <View style={styles.lanBadge}>
          <View style={styles.pulseDot} />
          <Text style={styles.lanText}>BOGOTÁ LAN ({telemetry.latencyMs}ms)</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        {/* Flag Status */}
        <View style={[styles.flagBadge, { borderColor: getFlagColor() }]}>
          <View style={[styles.flagDot, { backgroundColor: getFlagColor() }]} />
          <Text style={[styles.flagText, { color: getFlagColor() }]}>
            FLAG: {telemetry.flag}
          </Text>
        </View>

        {/* AI Coach Button */}
        <TouchableOpacity
          style={styles.aiButton}
          onPress={() => setIsAiModalOpen(true)}
          activeOpacity={0.8}
        >
          <Sparkles size={16} color="#00f3ff" />
          <Text style={styles.aiButtonText}>AI COACH</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.bgSecondary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoMain: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1.5,
  },
  logoSub: {
    color: COLORS.neonRed,
    fontWeight: '900',
    fontSize: 16,
    marginLeft: 3,
  },
  lanBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    gap: 6,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
  },
  lanText: {
    color: '#10b981',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    gap: 5,
  },
  flagDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  flagText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 243, 255, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#00f3ff',
    gap: 5,
  },
  aiButtonText: {
    color: '#00f3ff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
