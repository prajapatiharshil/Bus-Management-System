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

const mockPassengers = [
  { id: 'p1', name: 'John Doe', seat: '12A', destination: 'Tech Park', ticketType: 'cash' },
  { id: 'p2', name: 'Jane Smith', seat: '15B', destination: 'Medical Center', ticketType: 'card' },
  { id: 'p3', name: 'Mike Johnson', seat: '8C', destination: 'University Ave', ticketType: 'app' },
  { id: 'p4', name: 'Sarah Williams', seat: '20D', destination: 'Riverside Terminal', ticketType: 'cash' },
];

export default function Passengers() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses } = useBusStore();
  const assignedBus = buses[0];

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Passengers</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
              <MaterialCommunityIcons name="account-group" size={22} color={colors.info[500]} />
            </View>
            <View style={styles.cardHeaderInfo}>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>On Board</Text>
              <Text style={[styles.cardSubtitle, { color: dashboardColors.textSecondary }]}>
                {assignedBus?.currentPassengers || 0} of {assignedBus?.capacity || 0} seats
              </Text>
            </View>
          </View>

          <View style={styles.passengersList}>
            {mockPassengers.map((passenger) => (
              <View key={passenger.id} style={[styles.passengerItem, { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: dashboardColors.cardBorder }]}>
                <View style={styles.passengerLeft}>
                  <View style={[styles.passengerAvatar, { backgroundColor: colors.info[500] }]}>
                    <Text style={[styles.passengerInitial, { color: '#fff' }]}>
                      {passenger.name.charAt(0)}
                    </Text>
                  </View>
                  <View style={styles.passengerInfo}>
                    <Text style={[styles.passengerName, { color: dashboardColors.textPrimary }]}>
                      {passenger.name}
                    </Text>
                    <View style={styles.passengerDetails}>
                      <Text style={[styles.passengerDetail, { color: dashboardColors.textSecondary }]}>
                        Seat: {passenger.seat}
                      </Text>
                      <Text style={[styles.passengerDetail, { color: dashboardColors.textSecondary }]}>
                        • {passenger.destination}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={[styles.ticketTypeBadge, { backgroundColor: `${colors.success[500]}20` }]}>
                  <MaterialCommunityIcons 
                    name={passenger.ticketType === 'cash' ? 'cash' : passenger.ticketType === 'card' ? 'credit-card' : 'cellphone'} 
                    size={16} 
                    color={colors.success[500]} 
                  />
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
  cardHeaderInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  cardSubtitle: {
    fontSize: fontSize.sm,
    marginTop: spacing.xs,
  },
  passengersList: {
    gap: spacing.md,
  },
  passengerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  passengerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  passengerAvatar: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passengerInitial: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  passengerInfo: {
    flex: 1,
  },
  passengerName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  passengerDetails: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  passengerDetail: {
    fontSize: fontSize.sm,
  },
  ticketTypeBadge: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

