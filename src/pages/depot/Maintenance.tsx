import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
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

const maintenanceAlerts = [
  { id: 1, bus: 'BUS-003', issue: 'Oil Change Due', priority: 'medium', dueDate: 'Due Tomorrow' },
  { id: 2, bus: 'BUS-007', issue: 'Brake inspection', priority: 'high', dueDate: 'Due Today' },
  { id: 3, bus: 'BUS-012', issue: 'Tire Replacement', priority: 'low', dueDate: 'Due 1.3.2026' },
];

export default function Maintenance() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Depot' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Maintenance</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.warning[500] }]}>
                <MaterialCommunityIcons name="wrench" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Maintenance Alerts</Text>
            </View>
          </View>

          <View style={styles.alertsList}>
            {maintenanceAlerts.map((alert) => (
              <View
                key={alert.id}
                style={[
                  styles.alertItem,
                  { 
                    backgroundColor: alert.priority === 'high' 
                      ? `${colors.error[500]}10` 
                      : alert.priority === 'medium'
                      ? `${colors.warning[500]}10`
                      : 'rgba(255, 255, 255, 0.05)',
                    borderColor: alert.priority === 'high' 
                      ? `${colors.error[500]}30` 
                      : alert.priority === 'medium'
                      ? `${colors.warning[500]}30`
                      : dashboardColors.cardBorder
                  }
                ]}
              >
                <View style={styles.alertContent}>
                  <View style={styles.alertLeft}>
                    <Text style={[styles.alertBus, { color: dashboardColors.textPrimary }]}>{alert.bus}</Text>
                    <Text style={[styles.alertIssue, { color: dashboardColors.textSecondary }]}>{alert.issue}</Text>
                  </View>
                  {alert.priority === 'high' && (
                    <Feather name="alert-triangle" size={20} color={colors.error[500]} />
                  )}
                </View>
                <Text style={[
                  styles.alertDueDate,
                  { color: alert.priority === 'high' ? colors.error[500] : dashboardColors.textMuted }
                ]}>
                  {alert.dueDate}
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
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
  alertsList: {
    gap: spacing.md,
  },
  alertItem: {
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  alertContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  alertLeft: {
    flex: 1,
  },
  alertBus: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.xs,
  },
  alertIssue: {
    fontSize: fontSize.sm,
  },
  alertDueDate: {
    fontSize: fontSize.sm,
  },
});

