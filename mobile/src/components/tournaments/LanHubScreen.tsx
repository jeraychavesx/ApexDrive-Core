import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';
import {
  Trophy,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle,
  X,
  QrCode,
  Sparkles,
} from 'lucide-react-native';
import { Tournament } from '../../types';

export const LanHubScreen: React.FC = () => {
  const { tournaments, registerForTournament, pilotProfile } = useApp();
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false);

  // Form states
  const [nick, setNick] = useState<string>(pilotProfile.gamertag);
  const [team, setTeam] = useState<string>(pilotProfile.team);
  const [category, setCategory] = useState<string>('ApexDrive Zero-1 Spec A');

  const handleOpenRegister = (trn: Tournament) => {
    setSelectedTournament(trn);
    setIsRegisterModalOpen(true);
  };

  const handleConfirmRegistration = () => {
    if (!selectedTournament) return;
    registerForTournament(selectedTournament.id, { nick, team, category });
    setIsRegisterModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  const getStatusBadge = (status: Tournament['status']) => {
    switch (status) {
      case 'LIVE':
        return { label: 'EN VIVO', bg: 'rgba(215, 15, 35, 0.2)', border: COLORS.neonRed, color: COLORS.neonRed };
      case 'OPEN':
        return { label: 'INSCRIPCIONES ABIERTAS', bg: 'rgba(16, 185, 129, 0.2)', border: '#10b981', color: '#10b981' };
      case 'UPCOMING':
        return { label: 'PRÓXIMAMENTE', bg: 'rgba(245, 158, 11, 0.2)', border: '#f59e0b', color: '#f59e0b' };
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 1. LAN HUB STATUS BANNER */}
      <View style={styles.hubHeaderCard}>
        <View style={styles.hubTitleRow}>
          <View style={styles.hubDot} />
          <Text style={styles.hubTitle}>CIRCUITO CENTRAL BOGOTÁ // LAN LOBBY</Text>
        </View>
        <Text style={styles.hubDesc}>
          Eventos presenciales LAN con teleoperación FPV en pista física. Inscríbete a las mangas oficiales para disputar puntos ELO y trofeos.
        </Text>
      </View>

      {/* 2. LISTA DE TORNEOS Y SALAS */}
      <View style={styles.tournamentsList}>
        {tournaments.map((trn) => {
          const badge = getStatusBadge(trn.status);
          const isFull = trn.registeredCount >= trn.maxCapacity;

          return (
            <View
              key={trn.id}
              style={[
                styles.trnCard,
                trn.status === 'LIVE' && styles.trnCardLive,
              ]}
            >
              {/* Header Card */}
              <View style={styles.trnHeader}>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: badge.bg, borderColor: badge.border },
                  ]}
                >
                  <Text style={[styles.statusBadgeText, { color: badge.color }]}>
                    {badge.label}
                  </Text>
                </View>

                <View style={styles.slotsBadge}>
                  <Users size={12} color={COLORS.textMuted} />
                  <Text style={styles.slotsText}>
                    {trn.registeredCount}/{trn.maxCapacity} Pilotos
                  </Text>
                </View>
              </View>

              {/* Title & Circuit */}
              <Text style={styles.trnTitle}>{trn.title}</Text>
              
              <View style={styles.metaRow}>
                <MapPin size={12} color={COLORS.neonRed} />
                <Text style={styles.metaText}>{trn.circuit}</Text>
              </View>

              <View style={styles.metaGrid}>
                <View style={styles.metaItem}>
                  <Calendar size={12} color={COLORS.textMuted} />
                  <Text style={styles.metaItemText}>{trn.date}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Clock size={12} color={COLORS.textMuted} />
                  <Text style={styles.metaItemText}>{trn.time}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Trophy size={12} color="#f59e0b" />
                  <Text style={[styles.metaItemText, { color: '#f59e0b' }]}>{trn.prizePool}</Text>
                </View>
              </View>

              <Text style={styles.trnDescription}>{trn.description}</Text>

              {/* CTA Button */}
              {trn.isRegistered ? (
                <View style={styles.registeredButton}>
                  <CheckCircle size={14} color="#10b981" />
                  <Text style={styles.registeredButtonText}>INSCRITO // TICKET ACTIVO</Text>
                </View>
              ) : isFull ? (
                <View style={styles.disabledButton}>
                  <Text style={styles.disabledButtonText}>SALA COMPLETA (16/16)</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={styles.registerButton}
                  onPress={() => handleOpenRegister(trn)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.registerButtonText}>
                    INSCRIBIRSE AL TORNEO
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>

      {/* 3. MODAL DE INSCRIPCIÓN INTERACTIVA */}
      <Modal
        visible={isRegisterModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsRegisterModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>// REGISTRO DE PILOTO LAN</Text>
              <TouchableOpacity onPress={() => setIsRegisterModalOpen(false)}>
                <X size={20} color="#ffffff" />
              </TouchableOpacity>
            </View>

            {selectedTournament && (
              <View style={styles.selectedTrnSummary}>
                <Text style={styles.summaryTitle}>{selectedTournament.title}</Text>
                <Text style={styles.summaryCircuit}>{selectedTournament.circuit}</Text>
              </View>
            )}

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>GAMERTAG / NICK PILOTO</Text>
              <TextInput
                style={styles.formInput}
                value={nick}
                onChangeText={setNick}
                placeholder="Ej. CyberRacer_X"
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>ESCUDERÍA / EQUIPO</Text>
              <TextInput
                style={styles.formInput}
                value={team}
                onChangeText={setTeam}
                placeholder="Ej. Redline Dynamics"
                placeholderTextColor="#666"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>CATEGORÍA DE CHASIS</Text>
              <View style={styles.categorySelector}>
                <TouchableOpacity
                  style={[
                    styles.catOption,
                    category === 'ApexDrive Zero-1 Spec A' && styles.catOptionActive,
                  ]}
                  onPress={() => setCategory('ApexDrive Zero-1 Spec A')}
                >
                  <Text
                    style={[
                      styles.catOptionText,
                      category === 'ApexDrive Zero-1 Spec A' && styles.catOptionTextActive,
                    ]}
                  >
                    Zero-1 Estandarizado (PETG)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.catOption,
                    category === 'FPV Custom Open' && styles.catOptionActive,
                  ]}
                  onPress={() => setCategory('FPV Custom Open')}
                >
                  <Text
                    style={[
                      styles.catOptionText,
                      category === 'FPV Custom Open' && styles.catOptionTextActive,
                    ]}
                  >
                    FPV Custom Open Spec
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleConfirmRegistration}
              activeOpacity={0.8}
            >
              <Text style={styles.confirmButtonText}>CONFIRMAR ENLACE TELEMETRÍA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 4. MODAL DE CONFIRMACIÓN CON TICKET QR */}
      <Modal
        visible={isSuccessModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsSuccessModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.ticketCard}>
            <View style={styles.ticketTop}>
              <CheckCircle size={36} color="#10b981" />
              <Text style={styles.ticketSuccessTitle}>¡INSCRIPCIÓN EXITOSA!</Text>
              <Text style={styles.ticketSub}>
                Tu cupo ha sido reservado en el nodo de cronometraje LAN de Bogotá.
              </Text>
            </View>

            <View style={styles.ticketQrBox}>
              <QrCode size={110} color="#00f3ff" />
              <Text style={styles.ticketQrCode}>PASS: APEX-LAN-{Math.floor(1000 + Math.random() * 9000)}</Text>
              <Text style={styles.ticketQrHelp}>Presenta este código al ingresar al circuito presencial.</Text>
            </View>

            <TouchableOpacity
              style={styles.closeTicketButton}
              onPress={() => setIsSuccessModalOpen(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.closeTicketText}>LISTO // VOLVER AL HUB</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  hubHeaderCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 14,
  },
  hubTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  hubDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  hubTitle: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  hubDesc: {
    color: COLORS.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  tournamentsList: {
    gap: 14,
  },
  trnCard: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 8,
    padding: 16,
    gap: 10,
  },
  trnCardLive: {
    borderColor: COLORS.neonRed,
    borderWidth: 1.5,
  },
  trnHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  statusBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  slotsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  slotsText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
  trnTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: COLORS.neonRed,
    fontSize: 11,
    fontWeight: '700',
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    backgroundColor: '#121217',
    padding: 8,
    borderRadius: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaItemText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
  trnDescription: {
    color: '#c0c5ca',
    fontSize: 11,
    lineHeight: 16,
  },
  registerButton: {
    backgroundColor: COLORS.neonRed,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
    shadowColor: COLORS.neonRed,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  },
  registerButtonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  registeredButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: '#10b981',
    paddingVertical: 10,
    borderRadius: 6,
    gap: 6,
  },
  registeredButtonText: {
    color: '#10b981',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  disabledButton: {
    backgroundColor: '#202026',
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  disabledButtonText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.neonRed,
    borderRadius: 10,
    padding: 20,
    gap: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },
  selectedTrnSummary: {
    backgroundColor: '#121217',
    padding: 10,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.neonRed,
  },
  summaryTitle: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  summaryCircuit: {
    color: COLORS.neonRed,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  formGroup: {
    gap: 6,
  },
  formLabel: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  formInput: {
    backgroundColor: '#121217',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  categorySelector: {
    gap: 6,
  },
  catOption: {
    backgroundColor: '#121217',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  catOptionActive: {
    borderColor: COLORS.neonRed,
    backgroundColor: 'rgba(215, 15, 35, 0.15)',
  },
  catOptionText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '700',
  },
  catOptionTextActive: {
    color: '#ffffff',
    fontWeight: '900',
  },
  confirmButton: {
    backgroundColor: COLORS.neonRed,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 6,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  ticketCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: '#10b981',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 16,
  },
  ticketTop: {
    alignItems: 'center',
    gap: 8,
  },
  ticketSuccessTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  ticketSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
  ticketQrBox: {
    backgroundColor: '#0a0a0d',
    borderWidth: 1,
    borderColor: 'rgba(0, 243, 255, 0.4)',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    width: '100%',
    gap: 8,
  },
  ticketQrCode: {
    color: '#00f3ff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  ticketQrHelp: {
    color: COLORS.textMuted,
    fontSize: 9,
    textAlign: 'center',
  },
  closeTicketButton: {
    backgroundColor: '#1b1b22',
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    paddingVertical: 12,
    width: '100%',
    alignItems: 'center',
    borderRadius: 6,
  },
  closeTicketText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
