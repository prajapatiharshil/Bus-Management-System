import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  FontAwesome5,
  Feather,
} from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

const staffAttendance = [
  { id: 1, name: 'Michael Chen', role: 'Driver', status: 'present', shift: '9:00 AM - 5:00 PM' },
  { id: 2, name: 'David Kim', role: 'Driver', status: 'present', shift: '2:00 PM - 10:00 PM' },
  { id: 3, name: 'Sarah Williams', role: 'Conductor', status: 'present', shift: '6:00 AM - 2:00 PM' },
  { id: 4, name: 'Lisa Park', role: 'Conductor', status: 'absent', shift: '2:00 PM - 10:00 PM' },
  { id: 5, name: 'Robert Johnson', role: 'Driver', status: 'late', shift: '2:00 PM - 10:00 PM' },
];

const maintenanceAlerts = [
  { id: 1, bus: 'BUS-003', issue: 'Oil Change Due', priority: 'medium', dueDate: 'Due Tomorrow' },
  { id: 2, bus: 'BUS-007', issue: 'Brake inspection', priority: 'high', dueDate: 'Due Today' },
  { id: 3, bus: 'BUS-012', issue: 'Tire Replacement', priority: 'low', dueDate: 'Due 1.3.2026' },
];

export default function DepotDashboard() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>()
  const { buses, routes, loadBusData } = useBusStore()
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  const activeBuses = buses.filter(b => b.status === 'active').length;
  const idleBuses = buses.filter(b => b.status === 'idle').length;
  const maintenanceBuses = buses.filter(b => b.status === 'maintenance').length;

  const totalRevenue = buses.reduce((sum, bus) => sum + bus.todayRevenue, 0);
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]}>
              Depot Management
            </Text>
            <Text style={[styles.subtitle, { color: dashboardColors.textSecondary }]}>
              Central Bus Depot - {currentDate}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={[styles.buttonOutline, { borderColor: dashboardColors.cardBorder }]}
              onPress={() => {
                // Navigate to schedule if needed
              }}
            >
              <MaterialCommunityIcons name="calendar" size={14} color={dashboardColors.textPrimary} />
              <Text style={[styles.buttonText, { color: dashboardColors.textPrimary }]}>Schedule</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.buttonPrimary, { backgroundColor: colors.success[500] }]}
              onPress={() => {
                navigation.dispatch(CommonActions.navigate({ name: 'Analytics' }));
              }}
            >
              <MaterialCommunityIcons name="chart-bar" size={14} color="#fff" />
              <Text style={[styles.buttonText, { color: '#fff' }]}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Grid - 2x2 */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={[styles.statIconContainer, { backgroundColor: colors.info[500] }]}>
              <MaterialCommunityIcons name="bus" size={18} color="#fff" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>{buses.length}</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Total Fleet</Text>
            </View>
          </View>
          <View style={[styles.statCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={[styles.statIconContainer, { backgroundColor: colors.success[500] }]}>
              <MaterialCommunityIcons name="check-circle" size={18} color="#fff" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>{activeBuses}</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Active</Text>
            </View>
          </View>
          <View style={[styles.statCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={[styles.statIconContainer, { backgroundColor: colors.warning[500] }]}>
              <Feather name="clock" size={18} color="#fff" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>{idleBuses}</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Idle</Text>
            </View>
          </View>
          <View style={[styles.statCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={[styles.statIconContainer, { backgroundColor: colors.error[500] }]}>
              <MaterialCommunityIcons name="wrench" size={18} color="#fff" />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>{maintenanceBuses}</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Maintenance</Text>
            </View>
          </View>
        </View>

        {/* Fleet Overview */}
        <View style={[styles.card, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.info[500] }]}>
                <MaterialCommunityIcons name="bus" size={20} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>
                Fleet Overview
              </Text>
            </View>
            <TouchableOpacity style={[styles.filterButton, { borderColor: dashboardColors.cardBorder }]}>
              <Feather name="filter" size={16} color={dashboardColors.textPrimary} />
              <Text style={[styles.filterButtonText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                Filter
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={true}
            style={styles.tableScrollContainer}
            contentContainerStyle={styles.tableScrollContent}
          >
            <View style={styles.tableContainer}>
              <View style={[styles.tableHeader, { borderBottomColor: dashboardColors.cardBorder }]}>
                <View style={styles.tableHeaderCellBus}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Bus</Text>
                </View>
                <View style={styles.tableHeaderCellRoute}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Route</Text>
                </View>
                <View style={styles.tableHeaderCellDriver}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Driver</Text>
                </View>
                <View style={styles.tableHeaderCellStatus}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Status</Text>
                </View>
                <View style={styles.tableHeaderCellRevenue}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary, textAlign: 'right' }]}>Revenue</Text>
                </View>
              </View>
              {buses.slice(0, 5).map((bus) => (
                <View key={bus.id} style={[styles.tableRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                  <View style={styles.tableCellBus}>
                    <View style={styles.busCellContent}>
                      <View style={[styles.busIconSmall, { backgroundColor: colors.info[500] }]}>
                        <MaterialCommunityIcons name="bus" size={16} color="#fff" />
                      </View>
                      <Text style={[styles.busNumberText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                        {bus.number}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.tableCellRoute}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {bus.routeName}
                    </Text>
                  </View>
                  <View style={styles.tableCellDriver}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {bus.driverName}
                    </Text>
                  </View>
                  <View style={styles.tableCellStatus}>
                    <StatusBadge status={bus.status} size="sm" />
                  </View>
                  <View style={styles.tableCellRevenue}>
                    <Text style={[styles.revenueText, { color: colors.success[500] }]} numberOfLines={1}>
                      ${bus.todayRevenue.toFixed(2)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Maintenance Alerts */}
        <View style={[styles.card, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
          <View style={styles.cardHeaderLeft}>
            <View style={[styles.cardIconContainer, { backgroundColor: colors.warning[500] }]}>
              <MaterialCommunityIcons name="wrench" size={20} color="#fff" />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Maintenance Alerts</Text>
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

        {/* Staff Attendance & Revenue */}
        <View style={styles.bottomSection}>
          {/* Staff Attendance */}
          <View style={[styles.attendanceCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <View style={[styles.cardIconContainer, { backgroundColor: colors.success[500] }]}>
                  <MaterialCommunityIcons name="account-check" size={20} color="#fff" />
                </View>
                <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>
                  Staff Attendance
                </Text>
              </View>
              <TouchableOpacity 
                style={styles.viewAllButton}
                onPress={() => {
                  navigation.dispatch(CommonActions.navigate({ name: 'Staff' }));
                }}
              >
                <Text style={[styles.viewAllText, { color: colors.info[500] }]} numberOfLines={1}>
                  View All
                </Text>
                <Feather name="arrow-right" size={16} color={colors.info[500]} />
              </TouchableOpacity>
            </View>

            <View style={styles.staffList}>
              {staffAttendance.map((staff) => (
                <View key={staff.id} style={[styles.staffItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: dashboardColors.cardBorder }]}>
                  <View style={styles.staffInfo}>
                    <View style={[
                      styles.staffIcon,
                      { backgroundColor: staff.role === 'Driver' ? colors.success[500] : colors.warning[500] }
                    ]}>
                      <FontAwesome5 name="users" size={18} color="#fff" />
                    </View>
                    <View style={styles.staffTextContainer}>
                      <Text style={[styles.staffName, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                        {staff.name}
                      </Text>
                      <Text style={[styles.staffDetails, { color: dashboardColors.textMuted }]} numberOfLines={1}>
                        {staff.role} | {staff.shift}
                      </Text>
                    </View>
                  </View>
                  <View style={[
                    styles.staffStatus,
                    staff.status === 'present' 
                      ? { backgroundColor: `${colors.success[500]}20` }
                      : staff.status === 'absent'
                      ? { backgroundColor: `${colors.error[500]}20` }
                      : { backgroundColor: `${colors.warning[500]}20` }
                  ]}>
                    <Text style={[
                      styles.staffStatusText,
                      staff.status === 'present' 
                        ? { color: colors.success[500] }
                        : staff.status === 'absent'
                        ? { color: colors.error[500] }
                        : { color: colors.warning[500] }
                    ]} numberOfLines={1}>
                      {staff.status.charAt(0).toUpperCase() + staff.status.slice(1)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Today's Revenue */}
          <View style={[styles.revenueCard, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.success[500] }]}>
                <MaterialCommunityIcons name="wallet" size={20} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Today's Revenue</Text>
            </View>

            <View style={styles.revenueDisplay}>
              <Text style={[styles.revenueAmount, { color: dashboardColors.textPrimary }]}>
                ${totalRevenue.toFixed(2)}
              </Text>
              <View style={styles.revenueTrend}>
                <MaterialCommunityIcons name="trending-up" size={16} color={colors.success[500]} />
                <Text style={[styles.revenueTrendText, { color: colors.success[500] }]}>
                  45.2% from yesterday
                </Text>
              </View>
            </View>

            <View style={styles.routesGrid}>
              {routes.slice(0, 3).map((route, index) => {
                const routeColors = [colors.info[500], colors.success[500], colors.warning[500]];
                return (
                  <View key={route.id} style={[styles.routeRevenueItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
                    <View style={[styles.routeIconContainer, { backgroundColor: routeColors[index] }]}>
                      <MaterialCommunityIcons name="circle" size={16} color="#fff" />
                    </View>
                    <Text style={[styles.routeRevenueValue, { color: dashboardColors.textPrimary }]}>
                      ${(Math.random() * 500 + 200).toFixed(2)}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={[styles.monthlyTarget, { backgroundColor: `${colors.role.depot}20`, borderColor: `${colors.role.depot}30` }]}>
              <View style={styles.targetHeader}>
                <View>
                  <Text style={[styles.targetLabel, { color: dashboardColors.textSecondary }]}>Monthly Target</Text>
                  <Text style={[styles.targetValue, { color: dashboardColors.textPrimary }]}>$125,000</Text>
                </View>
                <View style={styles.targetAchieved}>
                  <Text style={[styles.targetLabel, { color: dashboardColors.textSecondary }]}>Achieved</Text>
                  <Text style={[styles.targetAchievedValue, { color: colors.role.depot }]}>78%</Text>
                </View>
              </View>
              <View style={[styles.progressBarContainer, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
                <View style={[styles.progressBar, { width: '78%', backgroundColor: colors.role.depot }]} />
              </View>
            </View>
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
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  headerLeft: {
    flex: 1,
    gap: spacing.xs / 2,
    minWidth: 0,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  subtitle: {
    fontSize: fontSize.xs,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 0,
  },
  buttonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  buttonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  buttonText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  statCard: {
    width: '48%',
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statContent: {
    gap: spacing.xs / 2,
  },
  statValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  statLabel: {
    fontSize: fontSize.xs,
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
    gap: spacing.md,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    flex: 1,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    flexShrink: 0,
  },
  filterButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  tableScrollContainer: {
    marginHorizontal: -spacing.lg,
  },
  tableScrollContent: {
    paddingHorizontal: spacing.lg,
  },
  tableContainer: {
    gap: 0,
    minWidth: 600,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.sm,
  },
  tableHeaderCellBus: {
    width: 90,
  },
  tableHeaderCellRoute: {
    width: 180,
  },
  tableHeaderCellDriver: {
    width: 130,
  },
  tableHeaderCellStatus: {
    width: 80,
  },
  tableHeaderCellRevenue: {
    width: 100,
    alignItems: 'flex-end',
  },
  tableHeaderText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.sm,
    alignItems: 'center',
  },
  tableCellBus: {
    width: 90,
    justifyContent: 'center',
  },
  tableCellRoute: {
    width: 180,
    justifyContent: 'center',
  },
  tableCellDriver: {
    width: 130,
    justifyContent: 'center',
  },
  tableCellStatus: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  tableCellRevenue: {
    width: 100,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  busCellContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  busIconSmall: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  busNumberText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    flexShrink: 1,
  },
  tableCellText: {
    fontSize: fontSize.xs,
    flexShrink: 1,
  },
  revenueText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  alertsList: {
    gap: spacing.md,
    marginTop: spacing.md,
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
  bottomSection: {
    gap: spacing.xl,
  },
  attendanceCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 0,
  },
  viewAllText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  staffList: {
    gap: spacing.md,
    marginTop: spacing.md,
  },
  staffItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    gap: spacing.md,
  },
  staffInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  staffIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  staffTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  staffName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.xs,
  },
  staffDetails: {
    fontSize: fontSize.sm,
  },
  staffStatus: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.lg,
    flexShrink: 0,
  },
  staffStatusText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  revenueCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  revenueDisplay: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    marginBottom: spacing.lg,
  },
  revenueAmount: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  revenueTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  revenueTrendText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
  },
  routesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  routeRevenueItem: {
    flex: 1,
    minWidth: 100,
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  routeIconContainer: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeRevenueValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  monthlyTarget: {
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  targetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  targetLabel: {
    fontSize: fontSize.sm,
    marginBottom: spacing.xs,
  },
  targetValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  targetAchieved: {
    alignItems: 'flex-end',
  },
  targetAchievedValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  progressBarContainer: {
    height: 8,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
});
