import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useBusStore } from '@/store/busStore';
import { useAuthStore } from '@/store/authStore';
import { dbService } from '@/lib/firebaseService';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  primary: '#06b6d4',
  accent: '#14b8a6',
};



export default function ConductorDashboard() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { user } = useAuthStore();
  const { buses, routes } = useBusStore();
  const assignedBus = buses[0];
  const [passengerCount, setPassengerCount] = useState(assignedBus?.currentPassengers || 0);
  const [tickets, setTickets] = useState<any[]>([]);
  
  useEffect(() => {
    const fetchTickets = async () => {
      if (assignedBus) {
        try {
          // Get tickets for the assigned bus route
          const allTickets = await dbService.tickets.getAll();
          const busTickets = allTickets.filter(ticket => ticket.busId === assignedBus.id);
          setTickets(busTickets);
        } catch (error) {
          console.error('Error fetching tickets:', error);
        }
      }
    };
    
    fetchTickets();
  }, [assignedBus]);


  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'cash':
        return 'cash';
      case 'card':
        return 'credit-card';
      case 'app':
        return 'cellphone';
      default:
        return 'cash';
    }
  };

  const getPaymentColor = (type: string) => {
    switch (type) {
      case 'cash':
        return colors.success[500];
      case 'card':
        return colors.role.depot;
      case 'app':
        return colors.info[500];
      default:
        return colors.success[500];
    }
  };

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
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
              Conductor Panel
            </Text>
            <View style={styles.busInfoRow}>
              <Text style={[styles.busNumber, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                {assignedBus?.number || 'No bus assigned'}
              </Text>
              <Text style={[styles.busInfoText, { color: dashboardColors.textSecondary }]} numberOfLines={1}>
                {assignedBus?.routeName || 'No route assigned'}
              </Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.actionButton, { borderColor: dashboardColors.cardBorder }]}
              onPress={() => {
                navigation.dispatch(CommonActions.navigate({ name: 'VerifyTicket' }));
              }}
            >
              <MaterialCommunityIcons name="qrcode" size={18} color={dashboardColors.textPrimary} />
              <Text style={[styles.actionButtonText, { color: dashboardColors.textPrimary }]}>Verify</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: dashboardColors.primary }]}
              onPress={() => {
                navigation.dispatch(CommonActions.navigate({ name: 'IssueTicket' }));
              }}
            >
              <MaterialCommunityIcons name="ticket" size={18} color="#fff" />
              <Text style={[styles.primaryButtonText, { color: '#fff' }]}>Issue</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats - Vertical List */}
        <View style={styles.statsList}>
          <View style={[styles.statCard, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.statHeader}>
              <View style={[styles.statIconContainer, { backgroundColor: colors.info[500] }]}>
                <MaterialCommunityIcons name="account-group" size={24} color="#fff" />
              </View>
              <MaterialCommunityIcons name="trending-up" size={18} color={colors.success[500]} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>
                {passengerCount}/{assignedBus?.capacity || 0}
              </Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Passengers</Text>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.statHeader}>
              <View style={[styles.statIconContainer, { backgroundColor: colors.success[500] }]}>
                <MaterialCommunityIcons name="ticket" size={24} color="#fff" />
              </View>
              <MaterialCommunityIcons name="trending-up" size={18} color={colors.success[500]} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>127</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Tickets Today</Text>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.statHeader}>
              <View style={[styles.statIconContainer, { backgroundColor: colors.warning[500] }]}>
                <MaterialCommunityIcons name="wallet" size={24} color="#fff" />
              </View>
              <MaterialCommunityIcons name="trending-up" size={18} color={colors.success[500]} />
            </View>
            <View style={styles.statContent}>
              <Text style={[styles.statValue, { color: dashboardColors.textPrimary }]}>$856.50</Text>
              <Text style={[styles.statLabel, { color: dashboardColors.textSecondary }]}>Revenue</Text>
            </View>
          </View>
        </View>

        {/* Passenger Counter & Next Stop Alert */}
        <View style={styles.twoColumnGrid}>
          {/* Passenger Counter */}
          <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
                <MaterialCommunityIcons name="account-group" size={22} color={colors.info[500]} />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Passenger Counter</Text>
            </View>
            
            <View style={styles.counterContainer}>
              <TouchableOpacity
                style={[styles.counterButton, { backgroundColor: `${colors.error[500]}20`, borderColor: colors.error[500] }]}
                onPress={() => setPassengerCount(Math.max(0, passengerCount - 1))}
              >
                <Feather name="minus" size={32} color={colors.error[500]} />
              </TouchableOpacity>

              <View style={styles.counterDisplay}>
                <Text style={[styles.counterValue, { color: dashboardColors.textPrimary }]}>{passengerCount}</Text>
                <Text style={[styles.counterLabel, { color: dashboardColors.textSecondary }]}>
                  of {assignedBus?.capacity || 0} seats
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.counterButton, { backgroundColor: `${colors.success[500]}20`, borderColor: colors.success[500] }]}
                onPress={() => setPassengerCount(Math.min(assignedBus?.capacity || 0, passengerCount + 1))}
              >
                <Feather name="plus" size={32} color={colors.success[500]} />
              </TouchableOpacity>
            </View>

            {/* Capacity Bar */}
            <View style={styles.capacitySection}>
              <View style={styles.capacityHeader}>
                <Text style={[styles.capacityLabel, { color: dashboardColors.textSecondary }]}>Capacity</Text>
                <Text style={[
                  styles.capacityPercent,
                  { color: assignedBus?.capacity && passengerCount / assignedBus?.capacity > 0.8 ? colors.error[500] : 
                          assignedBus?.capacity && passengerCount / assignedBus?.capacity > 0.6 ? colors.warning[500] : colors.success[500] }
                ]}>
                  {assignedBus?.capacity ? Math.round((passengerCount / assignedBus?.capacity) * 100) + '%' : '0%'}
                </Text>
              </View>
              <View style={[styles.progressBarContainer, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
                <View
                  style={[
                    styles.progressBar,
                    {
                      width: `${assignedBus?.capacity ? (passengerCount / assignedBus?.capacity) * 100 : 0}%`,
                      backgroundColor: assignedBus?.capacity && passengerCount / assignedBus?.capacity > 0.8 ? colors.error[500] :
                                      assignedBus?.capacity && passengerCount / assignedBus?.capacity > 0.6 ? colors.warning[500] : colors.success[500]
                    }
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Next Stop Alert */}
          <View style={[styles.card, { backgroundColor: `${colors.warning[500]}20`, borderColor: `${colors.warning[500]}30` }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: `${colors.warning[500]}20` }]}>
                <Feather name="alert-circle" size={22} color={colors.warning[500]} />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Approaching Stop</Text>
            </View>
            
            <View style={styles.nextStopInfo}>
              <Text style={[styles.nextStopName, { color: dashboardColors.textPrimary }]}>{assignedBus?.nextStop?.name || 'No stop assigned'}</Text>
              <Text style={[styles.nextStopEta, { color: colors.warning[500] }]}>
                Arriving in {assignedBus?.eta || 0} minutes
              </Text>
            </View>

            <View style={[styles.nextStopStats, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
              <View style={styles.nextStopStatItem}>
                <Text style={[styles.nextStopStatLabel, { color: dashboardColors.textSecondary }]}>Passengers Waiting</Text>
                <Text style={[styles.nextStopStatValue, { color: dashboardColors.textPrimary }]}>
                  {assignedBus?.nextStop?.passengersWaiting || 0}
                </Text>
              </View>
              <View style={styles.nextStopStatItem}>
                <Text style={[styles.nextStopStatLabel, { color: dashboardColors.textSecondary }]}>Available Seats</Text>
                <Text style={[styles.nextStopStatValue, { color: colors.success[500] }]}>
                  {(assignedBus?.capacity || 0) - passengerCount}
                </Text>
              </View>
            </View>

            <View style={[styles.alertBox, { backgroundColor: `${colors.error[500]}10`, borderColor: `${colors.error[500]}30` }]}>
              <Feather name="alert-circle" size={20} color={colors.error[500]} />
              <Text style={[styles.alertText, { color: colors.error[300] }]}>
                5 passengers have pre-booked destinations at this stop
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Tickets & Revenue */}
        <View style={styles.twoColumnGrid}>
          {/* Recent Tickets */}
          <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeader}>
                <View style={[styles.cardIconContainer, { backgroundColor: colors.success[500] }]}>
                  <MaterialCommunityIcons name="ticket" size={22} color="#fff" />
                </View>
                <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Recent Tickets</Text>
              </View>
              <TouchableOpacity>
                <Text style={[styles.viewAllText, { color: colors.info[500] }]}>View All</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.ticketsList}>
              {tickets.map((ticket) => (
                <View key={ticket.id} style={[styles.ticketItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: dashboardColors.cardBorder }]}>
                  <View style={styles.ticketItemLeft}>
                    <View style={[styles.ticketIconContainer, { backgroundColor: `${getPaymentColor('app')}20` }]}>
                      <MaterialCommunityIcons 
                        name={getPaymentIcon('app') as keyof typeof MaterialCommunityIcons.glyphMap} 
                        size={16} 
                        color={getPaymentColor('app')} 
                      />
                    </View>
                    <View style={styles.ticketInfo}>
                      <Text style={[styles.ticketRoute, { color: dashboardColors.textPrimary }]}>
                        {ticket.fromStop?.name || 'From'} → {ticket.toStop?.name || 'To'}
                      </Text>
                      <Text style={[styles.ticketTime, { color: dashboardColors.textMuted }]}>
                        {ticket.bookedAt ? new Date(ticket.bookedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'N/A'}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.ticketFare, { color: colors.success[500] }]}>
                    ${ticket.fare?.toFixed(2) || '0.00'}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Today's Revenue */}
          <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.warning[500] }]}>
                <MaterialCommunityIcons name="wallet" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Today's Revenue</Text>
            </View>
            
            <View style={styles.revenueDisplay}>
              <Text style={[styles.revenueValue, { color: dashboardColors.textPrimary }]}>$856.50</Text>
              <View style={styles.revenueTrend}>
                <MaterialCommunityIcons name="trending-up" size={16} color={colors.success[500]} />
                <Text style={[styles.revenueTrendText, { color: colors.success[500] }]}>
                  +12.5% from yesterday
                </Text>
              </View>
            </View>

            <View style={styles.revenueBreakdown}>
              {[
                { label: 'Cash', value: 425.00, percent: 50 },
                { label: 'Card', value: 298.50, percent: 35 },
                { label: 'App', value: 133.00, percent: 15 },
              ].map((item) => (
                <View key={item.label} style={[styles.revenueItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)' }]}>
                  <Text style={[styles.revenueItemLabel, { color: dashboardColors.textSecondary }]}>{item.label}</Text>
                  <Text style={[styles.revenueItemValue, { color: dashboardColors.textPrimary }]}>
                    ${item.value.toFixed(0)}
                  </Text>
                  <Text style={[styles.revenueItemPercent, { color: colors.info[500] }]}>{item.percent}%</Text>
                </View>
              ))}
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  headerLeft: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  busInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  busNumber: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  busInfoText: {
    fontSize: fontSize.sm,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
  },
  primaryButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  statsList: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    width: '100%',
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statContent: {
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  statLabel: {
    fontSize: fontSize.sm,
  },
  twoColumnGrid: {
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  card: {
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  viewAllText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.xl,
  },
  counterButton: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterDisplay: {
    alignItems: 'center',
  },
  counterValue: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
  },
  counterLabel: {
    fontSize: fontSize.base,
    marginTop: spacing.xs,
  },
  capacitySection: {
    gap: spacing.sm,
  },
  capacityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capacityLabel: {
    fontSize: fontSize.sm,
  },
  capacityPercent: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  progressBarContainer: {
    height: 12,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  nextStopInfo: {
    marginBottom: spacing.lg,
  },
  nextStopName: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
  nextStopEta: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
  },
  nextStopStats: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  nextStopStatItem: {
    flex: 1,
  },
  nextStopStatLabel: {
    fontSize: fontSize.sm,
    marginBottom: spacing.xs,
  },
  nextStopStatValue: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  alertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  alertText: {
    fontSize: fontSize.sm,
    flex: 1,
  },
  ticketsList: {
    gap: spacing.md,
  },
  ticketItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  ticketItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  ticketIconContainer: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketInfo: {
    flex: 1,
  },
  ticketRoute: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.xs,
  },
  ticketTime: {
    fontSize: fontSize.xs,
  },
  ticketFare: {
    fontSize: fontSize.base,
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
    marginTop: spacing.lg,
  },
  revenueItem: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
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
});
