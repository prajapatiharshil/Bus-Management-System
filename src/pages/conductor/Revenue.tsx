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

const revenueData = {
  today: 856.50,
  yesterday: 761.25,
  change: 12.5,
  breakdown: [
    { method: 'Cash', amount: 425.00, percent: 50, color: colors.success[500] },
    { method: 'Card', amount: 298.50, percent: 35, color: colors.role.depot },
    { method: 'App', amount: 133.00, percent: 15, color: colors.info[500] },
  ],
  daily: [
    { day: 'Mon', amount: 720.00 },
    { day: 'Tue', amount: 680.50 },
    { day: 'Wed', amount: 761.25 },
    { day: 'Thu', amount: 856.50 },
  ],
};

export default function Revenue() {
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
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Conductor' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Revenue</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.warning[500]}20` }]}>
              <MaterialCommunityIcons name="wallet" size={22} color={colors.warning[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Today's Revenue</Text>
          </View>

          <View style={styles.revenueDisplay}>
            <Text style={[styles.revenueValue, { color: dashboardColors.textPrimary }]}>
              ${revenueData.today.toFixed(2)}
            </Text>
            <View style={styles.revenueTrend}>
              <MaterialCommunityIcons name="trending-up" size={16} color={colors.success[500]} />
              <Text style={[styles.revenueTrendText, { color: colors.success[500] }]}>
                +{revenueData.change}% from yesterday
              </Text>
            </View>
          </View>

          <View style={styles.revenueBreakdown}>
            {revenueData.breakdown.map((item) => (
              <View key={item.method} style={[styles.revenueItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
                <View style={[styles.revenueItemIcon, { backgroundColor: `${item.color}20` }]}>
                  <MaterialCommunityIcons 
                    name={item.method === 'Cash' ? 'cash' : item.method === 'Card' ? 'credit-card' : 'smartphone'} 
                    size={20} 
                    color={item.color} 
                  />
                </View>
                <Text style={[styles.revenueItemLabel, { color: dashboardColors.textSecondary }]}>{item.method}</Text>
                <Text style={[styles.revenueItemValue, { color: dashboardColors.textPrimary }]}>
                  ${item.amount.toFixed(0)}
                </Text>
                <Text style={[styles.revenueItemPercent, { color: item.color }]}>{item.percent}%</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
              <MaterialCommunityIcons name="chart-line" size={22} color={colors.info[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Weekly Overview</Text>
          </View>

          <View style={styles.weeklyList}>
            {revenueData.daily.map((day) => (
              <View key={day.day} style={[styles.dailyItem, { borderBottomColor: dashboardColors.cardBorder }]}>
                <Text style={[styles.dailyDay, { color: dashboardColors.textPrimary }]}>{day.day}</Text>
                <Text style={[styles.dailyAmount, { color: dashboardColors.textSecondary }]}>
                  ${day.amount.toFixed(2)}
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
  revenueDisplay: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  revenueValue: {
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
  revenueBreakdown: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  revenueItem: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
  },
  revenueItemIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  revenueItemLabel: {
    fontSize: fontSize.xs,
    marginBottom: spacing.xs,
  },
  revenueItemValue: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  revenueItemPercent: {
    fontSize: fontSize.xs,
  },
  weeklyList: {
    gap: spacing.md,
  },
  dailyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
  },
  dailyDay: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  dailyAmount: {
    fontSize: fontSize.base,
  },
});

