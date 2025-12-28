import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

const scheduleStops = [
  { id: 1, name: 'Central Station', time: '08:00', status: 'completed', passengers: 12 },
  { id: 2, name: 'City Hall', time: '08:15', status: 'completed', passengers: 8 },
  { id: 3, name: 'Tech Park', time: '08:30', status: 'current', passengers: 0 },
  { id: 4, name: 'University Ave', time: '08:45', status: 'upcoming', passengers: 0 },
  { id: 5, name: 'Medical Center', time: '09:00', status: 'upcoming', passengers: 0 },
  { id: 6, name: 'Shopping District', time: '09:15', status: 'upcoming', passengers: 0 },
  { id: 7, name: 'Riverside Terminal', time: '09:35', status: 'upcoming', passengers: 0 },
];

export default function Schedule() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses } = useBusStore();
  const assignedBus = buses[0];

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Schedule</Text>
          <View style={{ width: 40 }} />
        </View>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="clock-outline" size={22} color={colors.warning[500]} />
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Today's Schedule</Text>
          </View>
          <View style={styles.scheduleList}>
            {scheduleStops.map((stop, index) => (
              <View key={stop.id} style={styles.scheduleItem}>
                <View style={styles.scheduleMarker}>
                  <View 
                    style={[
                      styles.scheduleDot,
                      stop.status === 'completed' && { backgroundColor: colors.success[500] },
                      stop.status === 'current' && { backgroundColor: colors.warning[500], borderWidth: 3, borderColor: `${colors.warning[500]}50` },
                      stop.status === 'upcoming' && { backgroundColor: dashboardColors.cardBorder },
                    ]}
                  >
                    {stop.status === 'completed' && (
                      <Feather name="check" size={10} color="#fff" />
                    )}
                  </View>
                  {index < scheduleStops.length - 1 && (
                    <View 
                      style={[
                        styles.scheduleConnector,
                        { backgroundColor: stop.status === 'completed' ? colors.success[500] : dashboardColors.cardBorder }
                      ]} 
                    />
                  )}
                </View>
                <View style={styles.scheduleInfo}>
                  <View style={styles.scheduleHeader}>
                    <Text 
                      style={[
                        styles.scheduleName,
                        { color: stop.status === 'current' ? colors.warning[500] : dashboardColors.textPrimary }
                      ]}
                    >
                      {stop.name}
                    </Text>
                    <Text style={[styles.scheduleTime, { color: dashboardColors.textSecondary }]}>{stop.time}</Text>
                  </View>
                  {stop.status === 'completed' && (
                    <Text style={[styles.schedulePassengers, { color: dashboardColors.textMuted }]}>
                      {stop.passengers} passengers boarded
                    </Text>
                  )}
                  {stop.status === 'current' && (
                    <View style={styles.currentBadge}>
                      <Text style={[styles.currentText, { color: colors.warning[500] }]}>Current Stop</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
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
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  scheduleList: {
    gap: spacing.md,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  scheduleMarker: {
    alignItems: 'center',
    width: 20,
  },
  scheduleDot: {
    width: 16,
    height: 16,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scheduleConnector: {
    width: 2,
    flex: 1,
    minHeight: 50,
    marginTop: spacing.xs,
  },
  scheduleInfo: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  scheduleName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  scheduleTime: {
    fontSize: fontSize.sm,
  },
  schedulePassengers: {
    fontSize: fontSize.sm,
  },
  currentBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: `${colors.warning[500]}20`,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  currentText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
});

