import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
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

export default function Fleet() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses } = useBusStore();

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Fleet Management</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.info[500] }]}>
                <MaterialCommunityIcons name="bus" size={22} color="#fff" />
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
              {buses.map((bus) => (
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
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  busNumberText: {
    fontSize: fontSize.sm,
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
});

