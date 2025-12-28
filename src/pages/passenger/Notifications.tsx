import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

export default function Notifications() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();

  const notifications = [
    {
      id: '1',
      title: 'Bus Arriving Soon',
      message: 'Your bus BUS-001 will arrive in 2 minutes',
      time: '2 min ago',
      read: false,
    },
    {
      id: '2',
      title: 'Ticket Confirmed',
      message: 'Your ticket for Route A1 has been confirmed',
      time: '1 hour ago',
      read: true,
    },
    {
      id: '3',
      title: 'Route Update',
      message: 'Route B2 schedule has been updated',
      time: '3 hours ago',
      read: true,
    },
  ];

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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Notifications</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.notificationsList}>
          {notifications.map((notification) => (
            <GlassCard
              key={notification.id}
              variant="light"
              padding="lg"
              style={{
                ...styles.notificationCard,
                backgroundColor: notification.read ? dashboardColors.card : 'rgba(6, 182, 212, 0.1)',
                borderColor: dashboardColors.cardBorder,
              }}
            >
              <View style={styles.notificationContent}>
                {!notification.read && (
                  <View style={styles.unreadDot} />
                )}
                <View style={styles.notificationText}>
                  <Text style={[styles.notificationTitle, { color: dashboardColors.textPrimary }]}>
                    {notification.title}
                  </Text>
                  <Text style={[styles.notificationMessage, { color: dashboardColors.textSecondary }]}>
                    {notification.message}
                  </Text>
                  <Text style={[styles.notificationTime, { color: dashboardColors.textMuted }]}>
                    {notification.time}
                  </Text>
                </View>
              </View>
            </GlassCard>
          ))}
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
  notificationsList: {
    gap: spacing.md,
  },
  notificationCard: {
    width: '100%',
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: '#06b6d4',
    marginTop: spacing.xs,
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  notificationMessage: {
    fontSize: fontSize.base,
    marginBottom: spacing.xs,
  },
  notificationTime: {
    fontSize: fontSize.sm,
  },
});

