import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

export default function VerifyTicket() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const [ticketId, setTicketId] = useState('');

  const handleVerifyTicket = () => {
    if (!ticketId.trim()) {
      Alert.alert('Error', 'Please enter a ticket ID or scan QR code');
      return;
    }
    Alert.alert('Success', 'Ticket verified! Valid until Medical Center', [
      { 
        text: 'OK', 
        onPress: () => {
          setTicketId('');
          navigation.dispatch(CommonActions.navigate({ name: 'Conductor' }));
        }
      }
    ]);
  };

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Conductor' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Verify Ticket</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
              <MaterialCommunityIcons name="qrcode" size={22} color={colors.info[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Ticket Verification</Text>
          </View>

          <View style={[styles.qrCodePlaceholder, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <MaterialCommunityIcons name="qrcode" size={64} color={dashboardColors.textMuted} />
            <Text style={[styles.qrCodeHint, { color: dashboardColors.textSecondary }]}>
              Scan passenger's ticket QR code
            </Text>
          </View>

          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: dashboardColors.cardBorder }]} />
            <Text style={[styles.dividerText, { color: dashboardColors.textSecondary }]}>OR</Text>
            <View style={[styles.dividerLine, { backgroundColor: dashboardColors.cardBorder }]} />
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.formLabel, { color: dashboardColors.textSecondary }]}>Enter Ticket ID</Text>
            <TextInput
              style={[styles.ticketIdInput, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder, color: dashboardColors.textPrimary }]}
              placeholder="Enter Ticket ID"
              placeholderTextColor={dashboardColors.textMuted}
              value={ticketId}
              onChangeText={setTicketId}
            />
          </View>

          <TouchableOpacity
            style={[styles.verifyButton, { backgroundColor: dashboardColors.primary }]}
            onPress={handleVerifyTicket}
          >
            <MaterialCommunityIcons name="check-circle" size={20} color="#fff" />
            <Text style={[styles.verifyButtonText, { color: '#fff' }]}>Verify Ticket</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.success[500]}20` }]}>
              <MaterialCommunityIcons name="history" size={22} color={colors.success[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Recent Verifications</Text>
          </View>

          <View style={styles.verificationsList}>
            {[
              { id: 'v1', ticketId: 'TKT-001', passenger: 'John Doe', status: 'valid', time: '5 min ago' },
              { id: 'v2', ticketId: 'TKT-002', passenger: 'Jane Smith', status: 'valid', time: '12 min ago' },
              { id: 'v3', ticketId: 'TKT-003', passenger: 'Mike Johnson', status: 'expired', time: '18 min ago' },
            ].map((verification) => (
              <View key={verification.id} style={[styles.verificationItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: dashboardColors.cardBorder }]}>
                <View style={styles.verificationLeft}>
                  <View style={[
                    styles.verificationStatus,
                    { backgroundColor: verification.status === 'valid' ? `${colors.success[500]}20` : `${colors.error[500]}20` }
                  ]}>
                    <MaterialCommunityIcons 
                      name={verification.status === 'valid' ? 'check-circle' : 'close-circle'} 
                      size={20} 
                      color={verification.status === 'valid' ? colors.success[500] : colors.error[500]} 
                    />
                  </View>
                  <View style={styles.verificationInfo}>
                    <Text style={[styles.verificationTicketId, { color: dashboardColors.textPrimary }]}>
                      {verification.ticketId}
                    </Text>
                    <Text style={[styles.verificationPassenger, { color: dashboardColors.textSecondary }]}>
                      {verification.passenger}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.verificationTime, { color: dashboardColors.textMuted }]}>
                  {verification.time}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </DashboardLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  qrCodePlaceholder: {
    width: 240,
    height: 240,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  qrCodeHint: {
    fontSize: fontSize.base,
    textAlign: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: fontSize.sm,
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  ticketIdInput: {
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    fontSize: fontSize.base,
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  verifyButtonText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  verificationsList: {
    gap: spacing.md,
  },
  verificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  verificationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  verificationStatus: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verificationInfo: {
    flex: 1,
  },
  verificationTicketId: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  verificationPassenger: {
    fontSize: fontSize.sm,
  },
  verificationTime: {
    fontSize: fontSize.sm,
  },
});

