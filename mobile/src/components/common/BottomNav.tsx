import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import { Gauge, Activity, Trophy, UserCheck } from 'lucide-react-native';
import { ScreenTab } from '../../types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const tabs: { key: ScreenTab; label: string; icon: any }[] = [
    { key: 'cockpit', label: 'COCKPIT', icon: Gauge },
    { key: 'ghost', label: 'TELEMETRÍA', icon: Activity },
    { key: 'tournaments', label: 'TORNEOS', icon: Trophy },
    { key: 'passport', label: 'PASAPORTE', icon: UserCheck },
  ];

  return (
    <View style={styles.navBar}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tabButton, isActive && styles.tabButtonActive]}
            onPress={() => setActiveTab(tab.key)}
            activeOpacity={0.7}
          >
            {isActive && <View style={styles.activeGlow} />}
            <Icon
              size={20}
              color={isActive ? COLORS.neonRed : COLORS.textMuted}
            />
            <Text
              style={[
                styles.tabLabel,
                { color: isActive ? '#ffffff' : COLORS.textMuted },
                isActive && styles.tabLabelActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.bgSecondary,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderDark,
    paddingVertical: 8,
    paddingBottom: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    position: 'relative',
  },
  tabButtonActive: {
    transform: [{ scale: 1.05 }],
  },
  activeGlow: {
    position: 'absolute',
    top: -8,
    width: 24,
    height: 3,
    backgroundColor: COLORS.neonRed,
    borderRadius: 2,
    shadowColor: COLORS.neonRed,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.9,
    shadowRadius: 6,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '700',
    marginTop: 4,
    letterSpacing: 1,
  },
  tabLabelActive: {
    fontWeight: '900',
    color: COLORS.neonRed,
  },
});
