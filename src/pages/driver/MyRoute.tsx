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

export default function MyRoute() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses, routes } = useBusStore();
  const assignedBus = buses[0];
  const assignedRoute = assignedBus && routes ? routes.find(r => r.name === assignedBus.routeName) : null;
  const routeToDisplay = assignedRoute || (routes && routes[0]) || { id: '', name: 'No route assigned', number: 'N/A', color: '#9ca3af', stops: [], totalDistance: 0, activeBuses: 0, avgDuration: 0 };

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>My Route</Text>
          <View style={{ width: 40 }} />
        </View>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
          <View style={styles.routeHeader}>
            <View style={[styles.routeBadge, { backgroundColor: routeToDisplay?.color || '#9ca3af' }]}>
              <Text style={[styles.routeNumber, { color: '#fff' }]}>{routeToDisplay?.number || 'N/A'}</Text>
            </View>
            <View style={styles.routeInfo}>
              <Text style={[styles.routeName, { color: dashboardColors.textPrimary }]}>{routeToDisplay?.name || 'No route assigned'}</Text>
              <Text style={[styles.routeDetails, { color: dashboardColors.textSecondary }]}>
                {(routeToDisplay?.stops?.length || 0)} stops • {(routeToDisplay?.totalDistance || 0)} km
              </Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons name="map-marker" size={22} color={colors.success[500]} />
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Route Stops</Text>
          </View>
          <View style={styles.stopsList}>
            {routeToDisplay?.stops?.map((stop, index) => (
              <View key={stop.id} style={styles.stopItem}>
                <View style={styles.stopMarker}>
                  <View style={[styles.stopDot, { backgroundColor: colors.success[500] }]} />
                  {routeToDisplay?.stops && index < routeToDisplay.stops.length - 1 && (
                    <View style={[styles.stopConnector, { backgroundColor: dashboardColors.cardBorder }]} />
                  )}
                </View>
                <View style={styles.stopInfo}>
                  <Text style={[styles.stopName, { color: dashboardColors.textPrimary }]}>{stop.name}</Text>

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
    marginBottom: spacing.lg,
  },
  routeHeader: {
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
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  routeDetails: {
    fontSize: fontSize.base,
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
  stopsList: {
    gap: spacing.md,
  },
  stopItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  stopMarker: {
    alignItems: 'center',
    width: 20,
  },
  stopDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
  },
  stopConnector: {
    width: 2,
    flex: 1,
    minHeight: 40,
    marginTop: spacing.xs,
  },
  stopInfo: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  stopName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  stopAddress: {
    fontSize: fontSize.sm,
  },
});

