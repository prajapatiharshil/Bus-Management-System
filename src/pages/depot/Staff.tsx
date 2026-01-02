import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, FontAwesome5, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';
import { useBusStore } from '@/store/busStore';
import { useEffect, useState } from 'react';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};


export default function Staff() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses, loadBusData } = useBusStore();  
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  
  // Extract unique drivers and conductors from buses
  const staffList = [];
  
  buses.forEach(bus => {
    // Add driver if they exist and not already in the list
    if (bus.driverId && bus.driverName) {
      const existingDriver = staffList.find(staff => staff.id === bus.driverId);
      if (!existingDriver) {
        staffList.push({
          id: bus.driverId,
          name: bus.driverName,
          role: 'Driver',
          status: bus.status === 'active' ? 'on duty' : bus.status,
          busNumber: bus.number,
          route: bus.routeName
        });
      }
    }
    
    // Add conductor if they exist and not already in the list
    if (bus.conductorId && bus.conductorName) {
      const existingConductor = staffList.find(staff => staff.id === bus.conductorId);
      if (!existingConductor) {
        staffList.push({
          id: bus.conductorId,
          name: bus.conductorName,
          role: 'Conductor',
          status: bus.status === 'active' ? 'on duty' : bus.status,
          busNumber: bus.number,
          route: bus.routeName
        });
      }
    }
  });
  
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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Staff Management</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.success[500] }]}>
                <MaterialCommunityIcons name="account-check" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>
                Active Staff
              </Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} onPress={() => loadBusData()}>
              <Text style={[styles.viewAllText, { color: colors.info[500] }]} numberOfLines={1}>
                Refresh
              </Text>
              <Feather name="refresh-cw" size={16} color={colors.info[500]} />
            </TouchableOpacity>
          </View>

          <View style={styles.staffList}>
            {staffList.map((staff) => (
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
                      {staff.role} | Bus: {staff.busNumber} | Route: {staff.route}
                    </Text>
                  </View>
                </View>
                <View style={[
                  styles.staffStatus,
                  staff.status === 'active' || staff.status === 'on duty'
                    ? { backgroundColor: `${colors.success[500]}20` }
                    : staff.status === 'idle'
                    ? { backgroundColor: `${colors.info[500]}20` }
                    : staff.status === 'maintenance'
                    ? { backgroundColor: `${colors.warning[500]}20` }
                    : staff.status === 'breakdown'
                    ? { backgroundColor: `${colors.error[500]}20` }
                    : { backgroundColor: `${colors.warning[500]}20` }
                ]}>
                  <Text style={[
                    styles.staffStatusText,
                    staff.status === 'active' || staff.status === 'on duty'
                      ? { color: colors.success[500] }
                      : staff.status === 'idle'
                      ? { color: colors.info[500] }
                      : staff.status === 'maintenance'
                      ? { color: colors.warning[500] }
                      : staff.status === 'breakdown'
                      ? { color: colors.error[500] }
                      : { color: colors.warning[500] }
                  ]} numberOfLines={1}>
                    {staff.status === 'on duty' ? 'On Duty' : staff.status.charAt(0).toUpperCase() + staff.status.slice(1)}
                  </Text>
                </View>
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
});

