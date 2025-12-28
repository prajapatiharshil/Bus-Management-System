import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { CrowdIndicator } from '@/components/ui/CrowdIndicator';
import { ETACountdown } from '@/components/ui/ETACountdown';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  primary: '#06b6d4',
  accent: '#14b8a6',
  secondary: '#06b6d4',
};

export default function TrackBus() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses } = useBusStore();
  const activeBuses = buses.filter(b => b.status === 'active');

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Passenger' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Track Bus</Text>
          <View style={{ width: 40 }} />
        </View>

        <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
          <View style={styles.cardTitleRow}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
              <MaterialCommunityIcons name="bus" size={22} color={colors.info[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Active Buses</Text>
          </View>
          <View style={styles.busesList}>
            {activeBuses.map((bus) => (
              <TouchableOpacity
                key={bus.id}
                style={{ ...styles.busItem, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}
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
                  <View style={styles.busLocation}>
                    <Feather name="map-pin" size={16} color={dashboardColors.textMuted} />
                    <Text style={[styles.busLocationText, { color: dashboardColors.textSecondary }]}>
                      {bus.currentLocation}
                    </Text>
                  </View>
                  <CrowdIndicator level={bus.crowdLevel} showLabel size="sm" />
                </View>
              </TouchableOpacity>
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
  busLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  busLocationText: {
    fontSize: fontSize.sm,
  },
});

