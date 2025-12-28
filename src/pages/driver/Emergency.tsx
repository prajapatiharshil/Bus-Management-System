import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

const emergencyTypes = [
  {
    id: 'accident',
    title: 'Accident',
    description: 'Report a traffic accident',
    icon: 'car-crash',
    color: colors.error[500],
  },
  {
    id: 'breakdown',
    title: 'Vehicle Breakdown',
    description: 'Bus mechanical failure',
    icon: 'wrench',
    color: colors.warning[500],
  },
  {
    id: 'medical',
    title: 'Medical Emergency',
    description: 'Passenger medical issue',
    icon: 'medical-bag',
    color: colors.error[500],
  },
  {
    id: 'security',
    title: 'Security Issue',
    description: 'Report security concern',
    icon: 'shield-alert',
    color: colors.error[500],
  },
];

export default function Emergency() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const handleEmergency = (type: string) => {
    Alert.alert(
      'Emergency Alert',
      'Emergency has been reported. Help is on the way!',
      [
        {
          text: 'OK',
          onPress: () => {
            setSelectedType(type);
            setTimeout(() => setSelectedType(null), 3000);
          }
        }
      ]
    );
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
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Driver' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Emergency</Text>
          <View style={{ width: 40 }} />
        </View>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="alert-triangle" size={22} color={colors.error[500]} />
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Emergency Services</Text>
          </View>
          <Text style={[styles.cardDescription, { color: dashboardColors.textSecondary }]}>
            Select the type of emergency to report. Help will be dispatched immediately.
          </Text>
        </GlassCard>

        <View style={styles.emergencyList}>
          {emergencyTypes.map((emergency) => (
            <TouchableOpacity
              key={emergency.id}
              style={[
                styles.emergencyCard,
                { 
                  backgroundColor: dashboardColors.card, 
                  borderColor: selectedType === emergency.id ? emergency.color : dashboardColors.cardBorder 
                }
              ]}
              onPress={() => handleEmergency(emergency.id)}
            >
              <View style={[styles.emergencyIconContainer, { backgroundColor: `${emergency.color}20` }]}>
                <MaterialCommunityIcons name={emergency.icon as any} size={28} color={emergency.color} />
              </View>
              <View style={styles.emergencyInfo}>
                <Text style={[styles.emergencyTitle, { color: dashboardColors.textPrimary }]}>
                  {emergency.title}
                </Text>
                <Text style={[styles.emergencyDescription, { color: dashboardColors.textSecondary }]}>
                  {emergency.description}
                </Text>
              </View>
              <Feather name="chevron-right" size={20} color={dashboardColors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: `${colors.error[500]}20`, borderColor: colors.error[500] }}>
          <View style={styles.sosSection}>
            <MaterialCommunityIcons name="alert-circle" size={32} color={colors.error[500]} />
            <Text style={[styles.sosTitle, { color: dashboardColors.textPrimary }]}>SOS Emergency</Text>
            <Text style={[styles.sosDescription, { color: dashboardColors.textSecondary }]}>
              Press the button below to immediately alert authorities of a critical emergency.
            </Text>
            <TouchableOpacity
              style={[styles.sosButton, { backgroundColor: colors.error[500] }]}
              onPress={() => {
                Alert.alert(
                  'SOS ACTIVATED',
                  'Emergency services have been notified. Help is on the way!',
                  [{ text: 'OK' }]
                );
              }}
            >
              <MaterialCommunityIcons name="alert" size={24} color="#fff" />
              <Text style={[styles.sosButtonText, { color: '#fff' }]}>Activate SOS</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>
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
    width: '100%',
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  cardDescription: {
    fontSize: fontSize.base,
    lineHeight: 20,
  },
  emergencyList: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    gap: spacing.md,
  },
  emergencyIconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  emergencyDescription: {
    fontSize: fontSize.sm,
  },
  sosSection: {
    alignItems: 'center',
    gap: spacing.md,
  },
  sosTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    textAlign: 'center',
  },
  sosDescription: {
    fontSize: fontSize.base,
    textAlign: 'center',
    lineHeight: 20,
  },
  sosButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    marginTop: spacing.md,
  },
  sosButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
});

