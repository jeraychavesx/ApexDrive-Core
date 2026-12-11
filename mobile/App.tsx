import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { AppProvider, useApp } from './src/context/AppContext';
import { HeaderHUD } from './src/components/common/HeaderHUD';
import { BottomNav } from './src/components/common/BottomNav';
import { CockpitScreen } from './src/components/hud/CockpitScreen';
import { GhostSectorScreen } from './src/components/telemetry/GhostSectorScreen';
import { LanHubScreen } from './src/components/tournaments/LanHubScreen';
import { PilotPassportScreen } from './src/components/passport/PilotPassportScreen';
import { AiCoachModal } from './src/components/ai/AiCoachModal';
import { COLORS } from './src/constants/theme';
import { Smartphone, Monitor } from 'lucide-react-native';

const MainNavigator: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <View style={styles.screenContainer}>
      <HeaderHUD />
      <View style={styles.screenBody}>
        {activeTab === 'cockpit' && <CockpitScreen />}
        {activeTab === 'ghost' && <GhostSectorScreen />}
        {activeTab === 'tournaments' && <LanHubScreen />}
        {activeTab === 'passport' && <PilotPassportScreen />}
      </View>
      <BottomNav />
      <AiCoachModal />
    </View>
  );
};

export default function App() {
  const isWeb = Platform.OS === 'web';
  const [deviceFrame, setDeviceFrame] = useState<boolean>(true);

  return (
    <AppProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bgPrimary} />

        {isWeb && deviceFrame ? (
          <View style={styles.webContainer}>
            {/* Web Toolbar */}
            <View style={styles.webToolbar}>
              <View style={styles.webBadge}>
                <Text style={styles.webBadgeText}>APEXDRIVE MOBILE ENGINE // DEV PREVIEW</Text>
              </View>

              <TouchableOpacity
                style={styles.toggleFrameBtn}
                onPress={() => setDeviceFrame(false)}
              >
                <Monitor size={14} color="#00f3ff" />
                <Text style={styles.toggleFrameText}>PANTALLA COMPLETA</Text>
              </TouchableOpacity>
            </View>

            {/* Mobile Phone Mockup Bezel */}
            <View style={styles.phoneFrame}>
              <View style={styles.phoneSpeaker} />
              <View style={styles.phoneScreenWrapper}>
                <MainNavigator />
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.fullContainer}>
            {isWeb && (
              <TouchableOpacity
                style={styles.floatingFrameToggle}
                onPress={() => setDeviceFrame(true)}
              >
                <Smartphone size={16} color="#00f3ff" />
                <Text style={styles.floatingToggleText}>Modo Teléfono</Text>
              </TouchableOpacity>
            )}
            <MainNavigator />
          </View>
        )}
      </SafeAreaView>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  fullContainer: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  screenBody: {
    flex: 1,
  },
  webContainer: {
    flex: 1,
    backgroundColor: '#070709',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  webToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 440,
    marginBottom: 10,
  },
  webBadge: {
    backgroundColor: 'rgba(215, 15, 35, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(215, 15, 35, 0.4)',
  },
  webBadgeText: {
    color: COLORS.neonRed,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  toggleFrameBtn: {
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
  toggleFrameText: {
    color: '#00f3ff',
    fontSize: 9,
    fontWeight: '800',
  },
  phoneFrame: {
    width: '100%',
    maxWidth: 420,
    height: '92%',
    maxHeight: 880,
    backgroundColor: '#15151a',
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#2b2b36',
    padding: 8,
    alignItems: 'center',
    shadowColor: COLORS.neonRed,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 15,
  },
  phoneSpeaker: {
    width: 60,
    height: 4,
    backgroundColor: '#3a3a46',
    borderRadius: 2,
    marginVertical: 4,
  },
  phoneScreenWrapper: {
    flex: 1,
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: COLORS.bgPrimary,
  },
  floatingFrameToggle: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(12, 12, 15, 0.9)',
    borderWidth: 1,
    borderColor: '#00f3ff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  floatingToggleText: {
    color: '#00f3ff',
    fontSize: 10,
    fontWeight: '800',
  },
});
