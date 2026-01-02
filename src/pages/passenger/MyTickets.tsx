import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import TicketDetailsWithQR from '@/components/ui/TicketDetailsWithQR';

import { useAuthStore } from '@/store/authStore';
import { dbService } from '@/lib/firebaseService';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  primary: '#06b6d4',
};

export default function MyTickets() {
  const navigation = useNavigation();
  const { user } = useAuthStore();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      if (!user) return;

      try {
        const result = await dbService.tickets.getByPassengerId(user.id);
        setTickets(result || []);
      } catch (err) {
        console.error('Error fetching tickets:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [user]);

  if (selectedTicket) {
    return (
      <DashboardLayout>
        <TicketDetailsWithQR
          ticketId={selectedTicket.id}
          routeName={selectedTicket.routeName || 'N/A'}
          busNumber={selectedTicket.busNumber || 'N/A'}
          boardingPoint={selectedTicket.fromStop?.name || 'N/A'}
          droppingPoint={selectedTicket.toStop?.name || 'N/A'}
          journeyDate={
            selectedTicket.journeyDate ||
            new Date(selectedTicket.bookedAt).toLocaleDateString()
          }
          journeyTime={
            selectedTicket.journeyTime ||
            new Date(selectedTicket.bookedAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
          }
          seatNumbers={selectedTicket.seatNumbers || [1]}
          passengers={selectedTicket.passengers || [{ name: 'Passenger', age: 0 }]}
          fare={selectedTicket.fare || 0}
          status={selectedTicket.status}
          bookedAt={selectedTicket.bookedAt}
          onClose={() => setSelectedTicket(null)}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <ScrollView
        style={{ backgroundColor: dashboardColors.background }}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]}>
              My Tickets
            </Text>
            <Text style={[styles.subtitle, { color: dashboardColors.textSecondary }]}>
              {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {/* Tickets */}
        <View style={styles.section}>
          {tickets.map((ticket) => (
            <React.Fragment key={ticket.id}>
              <GlassCard
                variant="light"
                padding="lg"
                style={{
                  ...styles.ticketCard,
                  backgroundColor: dashboardColors.card,
                  borderColor: dashboardColors.cardBorder,
                }}
              >
                <View style={styles.ticketHeader}>
                  <View style={styles.ticketRouteInfo}>
                    <View
                      style={[
                        styles.routeBadge,
                        { backgroundColor: colors.primary[500] },
                      ]}
                    >
                      <Text style={styles.routeNumber}>
                        {ticket.fromStop?.name?.charAt(0)}
                        {ticket.toStop?.name?.charAt(0)}
                      </Text>
                    </View>

                    <View style={styles.ticketInfo}>
                      <Text
                        style={[
                          styles.routeName,
                          { color: dashboardColors.textPrimary },
                        ]}
                      >
                        {ticket.fromStop?.name || 'From'} →{' '}
                        {ticket.toStop?.name || 'To'}
                      </Text>

                      <Text
                        style={[
                          styles.ticketDate,
                          { color: dashboardColors.textSecondary },
                        ]}
                      >
                        {ticket.bookedAt
                          ? new Date(ticket.bookedAt).toLocaleString()
                          : 'N/A'}
                      </Text>
                    </View>
                  </View>

                  <StatusBadge
                    status={
                      ticket.status === 'active' || ticket.status === 'booked'
                        ? 'active'
                        : ticket.status === 'completed'
                        ? 'success'
                        : 'idle'
                    }
                  />
                </View>
              </GlassCard>

              <View
                style={{
                  ...styles.ticketDetails,
                  borderTopColor: dashboardColors.cardBorder,
                }}
              >
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons
                    name="currency-usd"
                    size={16}
                    color={dashboardColors.textSecondary}
                  />
                  <Text style={{...styles.detailText, color: dashboardColors.textSecondary}}>
                    ${ticket.fare?.toFixed(2) || '0.00'}
                  </Text>
                </View>
              </View>

              {(ticket.status === 'active' || ticket.status === 'booked') && (
                <TouchableOpacity
                  style={{
                    ...styles.viewTicketButton,
                    backgroundColor: colors.success[500],
                  }}
                  onPress={() => setSelectedTicket(ticket)}
                >
                  <MaterialCommunityIcons name="qrcode" size={20} color="#fff" />
                  <Text style={styles.viewTicketText}>View QR Code</Text>
                </TouchableOpacity>
              )}
            </React.Fragment>
          ))}
        </View>

        {tickets.length === 0 && !loading && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="ticket-outline"
              size={64}
              color={dashboardColors.textMuted}
            />
            <Text style={{...styles.emptyStateText, color: dashboardColors.textPrimary}}>
              No tickets found
            </Text>
            <Text
              style={{
                ...styles.emptyStateSubtext,
                color: dashboardColors.textSecondary,
              }}
            >
              Book your first ticket to get started
            </Text>

            <TouchableOpacity
              style={{...styles.bookButton, backgroundColor: dashboardColors.primary}}
              onPress={() =>
                navigation.dispatch(CommonActions.navigate({ name: 'BookTicket' }))
              }
            >
              <Text style={styles.bookButtonText}>Book Ticket</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </DashboardLayout>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerContent: {
    marginLeft: spacing.md,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
  },
  subtitle: {
    fontSize: fontSize.base,
  },
  section: {
    marginBottom: spacing.lg,
  },
  ticketCard: {
    marginBottom: spacing.md,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketRouteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  routeBadge: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  routeNumber: {
    color: '#fff',
    fontWeight: fontWeight.bold,
  },
  ticketInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  ticketDate: {
    fontSize: fontSize.sm,
  },
  ticketDetails: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  detailText: {
    fontSize: fontSize.sm,
  },
  viewTicketButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
  },
  viewTicketText: {
    color: '#fff',
    fontWeight: fontWeight.semibold,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: spacing['3xl'],
  },
  emptyStateText: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    marginTop: spacing.md,
  },
  emptyStateSubtext: {
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  bookButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: fontWeight.semibold,
  },
});
