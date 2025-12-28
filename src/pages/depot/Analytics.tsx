import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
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

export default function Analytics() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses, routes } = useBusStore();
  const totalRevenue = buses.reduce((sum, bus) => sum + bus.todayRevenue, 0);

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Analytics</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.success[500] }]}>
                <MaterialCommunityIcons name="wallet" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Today's Revenue</Text>
            </View>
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
            {routes.slice(0, 3).map((route) => (
              <View key={route.id} style={[styles.routeRevenueItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
                <View style={styles.routeRevenueHeader}>
                  <View style={[styles.routeDot, { backgroundColor: route.color }]} />
                  <Text style={[styles.routeNumber, { color: dashboardColors.textSecondary }]}>{route.number}</Text>
                </View>
                <Text style={[styles.routeRevenueValue, { color: dashboardColors.textPrimary }]}>
                  ${(Math.random() * 500 + 200).toFixed(2)}
                </Text>
              </View>
            ))}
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
  },
  routeRevenueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
  },
  routeNumber: {
    fontSize: fontSize.sm,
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

