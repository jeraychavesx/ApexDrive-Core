import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import {
  Sparkles,
  X,
  Target,
  Zap,
  TrendingDown,
  Check,
  Bot,
} from 'lucide-react-native';

export const AiCoachModal: React.FC = () => {
  const { isAiModalOpen, setIsAiModalOpen, aiCoachInsight, setTelemetry } = useApp();
  const [applied, setApplied] = useState(false);

  const handleApplyTip = () => {
    setApplied(true);
    setTelemetry((prev) => ({
      ...prev,
      delta: parseFloat((prev.delta - 0.22).toFixed(2)),
      speed: parseFloat((prev.speed + 2.5).toFixed(1)),
    }));
    setTimeout(() => {
      setApplied(false);
      setIsAiModalOpen(false);
    }, 1200);
  };

  return (
    <Modal
      visible={isAiModalOpen}
      transparent
      animationType="slide"
      onRequestClose={() => setIsAiModalOpen(false)}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <View style={styles.botIconBadge}>
                <Bot size={20} color="#00f3ff" />
              </View>
              <View>
                <Text style={styles.headerTag}>APEX AI TELEMETRY ENGINE</Text>
                <Text style={styles.headerTitle}>Informe Técnico de Carrera</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => setIsAiModalOpen(false)}>
              <X size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.bodyScroll} contentContainerStyle={styles.bodyContent}>
            {/* Target Recommendation */}
            <View style={styles.insightBox}>
              <View style={styles.insightTopRow}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{aiCoachInsight.category}</Text>
                </View>
                <View style={styles.impactBadge}>
                  <TrendingDown size={14} color="#10b981" />
                  <Text style={styles.impactText}>Ganancia estimada: {aiCoachInsight.impactTime}</Text>
                </View>
              </View>

              <Text style={styles.insightTitle}>{aiCoachInsight.title}</Text>
              <Text style={styles.insightSummary}>{aiCoachInsight.summary}</Text>
            </View>

            {/* Detailed AI debrief */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Target size={16} color={COLORS.neonRed} />
                <Text style={styles.sectionLabel}>ANÁLISIS DE TELEMETRÍA EN CURVA</Text>
              </View>
              <Text style={styles.sectionBody}>{aiCoachInsight.detailedTip}</Text>
            </View>

            {/* Chasis Spec Tip */}
            <View style={styles.chasisTipCard}>
              <View style={styles.sectionHeader}>
                <Zap size={16} color="#00f3ff" />
                <Text style={[styles.sectionLabel, { color: '#00f3ff' }]}>
                  COMPORTAMIENTO CHASIS ZERO-1 (PETG)
                </Text>
              </View>
              <Text style={styles.sectionBody}>{aiCoachInsight.circuitTip}</Text>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={[styles.applyButton, applied && styles.applyButtonSuccess]}
              onPress={handleApplyTip}
              activeOpacity={0.8}
            >
              {applied ? (
                <>
                  <Check size={18} color="#ffffff" />
                  <Text style={styles.applyButtonText}>¡CORRECCIÓN APLICADA A TELEMETRÍA!</Text>
                </>
              ) : (
                <>
                  <Sparkles size={18} color="#ffffff" />
                  <Text style={styles.applyButtonText}>SIMULAR MEJORA EN TELEMETRÍA (-0.22s)</Text>
                </>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: COLORS.bgSecondary,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.4)',
    maxHeight: '85%',
    padding: 20,
    gap: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderDark,
    paddingBottom: 14,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  botIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 243, 255, 0.15)',
    borderWidth: 1,
    borderColor: '#00f3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTag: {
    color: '#00f3ff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  bodyScroll: {
    flexGrow: 0,
  },
  bodyContent: {
    gap: 14,
    paddingBottom: 20,
  },
  insightBox: {
    backgroundColor: '#121217',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
    gap: 8,
  },
  insightTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: 'rgba(215, 15, 35, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.neonRed,
  },
  categoryText: {
    color: COLORS.neonRed,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  impactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  impactText: {
    color: '#10b981',
    fontSize: 10,
    fontWeight: '800',
  },
  insightTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  insightSummary: {
    color: '#c0c5ca',
    fontSize: 11,
    lineHeight: 16,
  },
  sectionCard: {
    backgroundColor: '#121217',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
    gap: 8,
  },
  chasisTipCard: {
    backgroundColor: 'rgba(0, 243, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.25)',
    borderRadius: 8,
    padding: 14,
    gap: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionLabel: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  sectionBody: {
    color: '#c0c5ca',
    fontSize: 11,
    lineHeight: 17,
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.neonRed,
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
    shadowColor: COLORS.neonRed,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  applyButtonSuccess: {
    backgroundColor: '#10b981',
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
