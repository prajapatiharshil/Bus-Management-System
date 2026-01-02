import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CrowdIndicator } from '@/components/ui/CrowdIndicator';
import { ETACountdown } from '@/components/ui/ETACountdown';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 375;

// Dark theme colors for passenger dashboard
const dashboardColors = {
  background: '#0f172a', // Dark navy
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  primary: '#06b6d4', // Cyan
  accent: '#14b8a6', // Teal
  secondary: '#06b6d4', // Cyan
};

export default function PassengerDashboard() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>()
  const { buses, routes, loadBusData } = useBusStore();
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  const [nearbyBuses] = useState(buses.filter(b => b.status === 'active').slice(0, 3));

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.headerContent}>
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]}>Welcome Back! 👋</Text>
            <Text style={[styles.subtitle, { color: dashboardColors.textSecondary }]}>Find your bus and travel smart</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={[styles.buttonOutline, { borderColor: dashboardColors.cardBorder }]}
              onPress={() => {
                navigation.dispatch(
                  CommonActions.navigate({
                    name: 'Notifications',
                  })
                );
              }}
            >
              <Feather name="bell" size={18} color={dashboardColors.textPrimary} />
              <Text style={[styles.buttonText, { color: dashboardColors.textPrimary }]}>Notification</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.buttonPrimary, { backgroundColor: dashboardColors.primary }]}
              onPress={() => {
                navigation.dispatch(
                  CommonActions.navigate({
                    name: 'BookTicket',
                  })
                );
              }}
            >
              <MaterialCommunityIcons name="ticket" size={18} color="#fff" />
              <Text style={[styles.buttonText, { color: '#fff' }]}>Book Ticket</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section - Vertical List */}
        <View style={styles.statsSection}>
          <GlassCard variant="light" padding="md" style={{ ...styles.statCard, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.statRow}>
              <View style={styles.statLeft}>
                <View style={[styles.statIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
                  <MaterialCommunityIcons name="bus" size={24} color={colors.info[500]} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>12</Text>
                  <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Active Buses</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="check-circle" size={20} color={colors.success[500]} />
            </View>
          </GlassCard>

          <GlassCard variant="light" padding="md" style={{ ...styles.statCard, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.statRow}>
              <View style={styles.statLeft}>
                <View style={[styles.statIconContainer, { backgroundColor: `${colors.success[500]}20` }]}>
                  <MaterialCommunityIcons name="map-marker" size={24} color={colors.success[500]} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>5</Text>
                  <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Nearby Stops</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="check-circle" size={20} color={colors.success[500]} />
            </View>
          </GlassCard>

          <GlassCard variant="light" padding="md" style={{ ...styles.statCard, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.statRow}>
              <View style={styles.statLeft}>
                <View style={[styles.statIconContainer, { backgroundColor: `${colors.warning[500]}20` }]}>
                  <Feather name="clock" size={24} color={colors.warning[500]} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>4 min</Text>
                  <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Avg Wait</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="check-circle" size={20} color={colors.success[500]} />
            </View>
          </GlassCard>

          <GlassCard variant="light" padding="md" style={{ ...styles.statCard, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.statRow}>
              <View style={styles.statLeft}>
                <View style={[styles.statIconContainer, { backgroundColor: `${colors.role.depot}20` }]}>
                  <MaterialCommunityIcons name="ticket" size={24} color={colors.role.depot} />
                </View>
                <View style={styles.statInfo}>
                  <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>3</Text>
                  <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>My Tickets</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="check-circle" size={20} color={colors.success[500]} />
            </View>
          </GlassCard>
        </View>

        {/* Quick Actions - Vertical List */}
        <View style={styles.section}>
          <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.cardTitleRow}>
              <View style={[styles.cardIconContainer, { backgroundColor: `${colors.warning[500]}20` }]}>
                <Feather name="zap" size={22} color={colors.warning[500]} />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Quick Actions</Text>
            </View>
            <View style={styles.actionsList}>
              <TouchableOpacity
                style={[styles.actionButtonVertical, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}
                onPress={() => {
                  navigation.dispatch(
                    CommonActions.navigate({
                      name: 'TrackBus',
                    })
                  );
                }}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.info[500] }]}>
                  <MaterialCommunityIcons name="map-marker" size={28} color="#fff" />
                </View>
                <Text style={[styles.actionLabel, { color: dashboardColors.textPrimary }]}>Track Bus</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButtonVertical, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}
                onPress={() => {
                  navigation.dispatch(
                    CommonActions.navigate({
                      name: 'BookTicket',
                    })
                  );
                }}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.role.depot }]}>
                  <MaterialCommunityIcons name="ticket" size={28} color="#fff" />
                </View>
                <Text style={[styles.actionLabel, { color: dashboardColors.textPrimary }]}>Book Ticket</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButtonVertical, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}
                onPress={() => {
                  navigation.dispatch(
                    CommonActions.navigate({
                      name: 'MyTickets',
                    })
                  );
                }}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.warning[500] }]}>
                  <Feather name="clock" size={28} color="#fff" />
                </View>
                <Text style={[styles.actionLabel, { color: dashboardColors.textPrimary }]}>My Tickets</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButtonVertical, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}
                onPress={() => {
                  navigation.navigate('FindStop' as never);
                }}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.success[500] }]}>
                  <Feather name="navigation" size={28} color="#fff" />
                </View>
                <Text style={[styles.actionLabel, { color: dashboardColors.textPrimary }]}>Find Stop</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        </View>

        {/* Nearby Buses */}
        <View style={styles.section}>
          <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
                  <MaterialCommunityIcons name="bus" size={22} color={colors.info[500]} />
                </View>
                <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Nearby Buses</Text>
              </View>
              <TouchableOpacity 
                onPress={() => {
                  navigation.dispatch(
                    CommonActions.navigate({
                      name: 'TrackBus',
                    })
                  );
                }}
                style={styles.viewAllButton}
                activeOpacity={0.7}
              >
                <Text style={[styles.viewAllText, { color: colors.info[500] }]}>View All</Text>
                <Feather name="chevron-right" size={16} color={colors.info[500]} />
              </TouchableOpacity>
            </View>
            <View style={styles.busesList}>
              {nearbyBuses.map((bus) => (
                <TouchableOpacity
                  key={bus.id}
                  style={{ ...styles.busItem, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}
                  onPress={() => {
                    navigation.dispatch(
                      CommonActions.navigate({
                        name: 'TrackBus',
                      })
                    );
                  }}
                >
                  <View style={styles.busItemHeader}>
                    <View style={styles.busItemInfo}>
                      <View style={[styles.busIconContainer, { backgroundColor: colors.info[500] }]}>
                        <MaterialCommunityIcons name="bus" size={28} color="#fff" />
                      </View>
                      <View style={styles.busInfoText}>
                        <Text style={[styles.busNumber, { color: dashboardColors.textPrimary }]}>{bus.number}</Text>
                        <Text style={[styles.busRoute, { color: dashboardColors.textSecondary }]}>{bus.routeName}</Text>
                      </View>
                    </View>
                    <View style={styles.busEta}>
                      <ETACountdown minutes={bus.eta} variant="compact" />
                      <Text style={[styles.busStopText, { color: dashboardColors.textMuted }]}>to {bus.nextStop.name}</Text>
                    </View>
                  </View>
                  <View style={[styles.busFooter, { borderTopColor: dashboardColors.cardBorder }]}>
                    <CrowdIndicator level={bus.crowdLevel} showLabel size="sm" />
                    <StatusBadge status={bus.status} size="sm" />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>
        </View>

        {/* Popular Routes */}
        <View style={styles.section}>
          <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.cardTitleRow}>
              <View style={[styles.cardIconContainer, { backgroundColor: `${colors.success[500]}20` }]}>
                <Feather name="navigation" size={22} color={colors.success[500]} />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Popular Routes</Text>
            </View>
            <View style={styles.routesList}>
              {routes.map((route) => (
                <TouchableOpacity
                  key={route.id}
                  style={{ ...styles.routeItem, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}
                  onPress={() => {
                    navigation.dispatch(
                      CommonActions.navigate({
                        name: 'BookTicket',
                      })
                    );
                  }}
                >
                  <View style={styles.routeContent}>
                    <View style={[styles.routeBadge, { backgroundColor: route.color }]}>
                      <Text style={[styles.routeNumber, { color: '#fff' }]}>{route.number}</Text>
                    </View>
                    <View style={styles.routeInfo}>
                      <Text style={[styles.routeName, { color: dashboardColors.textPrimary }]}>{route.name}</Text>
                      <View style={styles.routeDetails}>
                        <View style={styles.routeDetailItem}>
                          <MaterialCommunityIcons name="bus" size={16} color={dashboardColors.textMuted} />
                          <Text style={[styles.routeDetailText, { color: dashboardColors.textSecondary }]}>{route.activeBuses} buses</Text>
                        </View>
                        <View style={styles.routeDetailItem}>
                          <Feather name="clock" size={16} color={dashboardColors.textMuted} />
                          <Text style={[styles.routeDetailText, { color: dashboardColors.textSecondary }]}>~{route.avgDuration} min</Text>
                        </View>
                      </View>
                    </View>
                    <Feather name="arrow-right" size={20} color={dashboardColors.textMuted} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>
        </View>

        {/* Live Map Preview */}
        <View style={styles.section}>
          <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <View style={[styles.cardIconContainer, { backgroundColor: `${colors.error[500]}20` }]}>
                  <MaterialCommunityIcons name="map-marker" size={22} color={colors.error[500]} />
                </View>
                <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Live Bus Map</Text>
              </View>
              <TouchableOpacity 
                style={[styles.openMapButton, { borderColor: dashboardColors.cardBorder }]}
                onPress={() => {
                  navigation.navigate('TrackBus' as never);
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.openMapText, { color: dashboardColors.textPrimary }]}>Open Map</Text>
                <Feather name="chevron-right" size={16} color={dashboardColors.textPrimary} />
              </TouchableOpacity>
            </View>
            <View style={{ ...styles.mapPreview, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              {nearbyBuses.map((bus, i) => (
                <View
                  key={bus.id}
                  style={[
                    styles.busMarker,
                    {
                      left: `${30 + i * 20}%`,
                      top: `${35 + (i % 2) * 20}%`,
                    },
                  ]}
                />
              ))}
              <View style={styles.mapPlaceholder}>
                <MaterialCommunityIcons name="map-marker" size={56} color={colors.info[500]} />
                <Text style={[styles.mapPlaceholderText, { color: dashboardColors.textSecondary }]}>Click to view interactive map</Text>
              </View>
            </View>
          </GlassCard>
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
    gap: spacing.lg,
  },
  // Header Section
  headerSection: {
    marginBottom: spacing.lg,
  },
  headerContent: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  buttonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    backgroundColor: 'transparent',
  },
  buttonPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  buttonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  // Stats Section - Vertical List
  statsSection: {
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    width: '100%',
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.base,
  },
  // Section Styles
  section: {
    marginBottom: spacing.lg,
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    width: '100%',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  viewAllText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  openMapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  openMapText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  // Quick Actions - Vertical List
  actionsList: {
    gap: spacing.md,
  },
  actionButtonVertical: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    flex: 1,
  },
  // Buses List
  busesList: {
    gap: spacing.md,
  },
  busItem: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  busItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  busItemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  busIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  busInfoText: {
    flex: 1,
  },
  busNumber: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  busRoute: {
    fontSize: fontSize.sm,
  },
  busEta: {
    alignItems: 'flex-end',
  },
  busStopText: {
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
  busFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  // Routes List
  routesList: {
    gap: spacing.md,
  },
  routeItem: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  routeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  routeBadge: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeNumber: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  routeInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  routeDetails: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  routeDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  routeDetailText: {
    fontSize: fontSize.sm,
  },
  // Map Section
  mapPreview: {
    height: 300,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  busMarker: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: borderRadius.full,
    backgroundColor: colors.info[500],
    borderWidth: 3,
    borderColor: '#fff',
    zIndex: 1,
  },
  mapPlaceholder: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -50 }],
    alignItems: 'center',
    gap: spacing.md,
    width: 200,
  },
  mapPlaceholderText: {
    fontSize: fontSize.base,
    textAlign: 'center',
  },
});
