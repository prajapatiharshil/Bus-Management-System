import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

// Dark theme colors for passenger pages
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

interface Ticket {
  id: string;
  routeName: string;
  routeNumber: string;
  date: string;
  time: string;
  passengers: number;
  price: number;
  status: 'active' | 'used' | 'expired';
  qrCode?: string;
}

const mockTickets: Ticket[] = [
  {
    id: '1',
    routeName: 'Downtown Express',
    routeNumber: '101',
    date: '2024-01-15',
    time: '09:30 AM',
    passengers: 1,
    price: 2.50,
    status: 'active',
  },
  {
    id: '2',
    routeName: 'Airport Shuttle',
    routeNumber: '205',
    date: '2024-01-14',
    time: '02:15 PM',
    passengers: 2,
    price: 5.00,
    status: 'used',
  },
  {
    id: '3',
    routeName: 'City Center Loop',
    routeNumber: '301',
    date: '2024-01-13',
    time: '11:00 AM',
    passengers: 1,
    price: 2.50,
    status: 'expired',
  },
];

export default function MyTickets() {
  const navigation = useNavigation();
  const [tickets] = useState<Ticket[]>(mockTickets);

  const getStatusColor = (status: Ticket['status']) => {
    switch (status) {
      case 'active':
        return colors.success[500];
      case 'used':
        return colors.text.muted;
      case 'expired':
        return colors.error[500];
      default:
        return colors.text.secondary;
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
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]}>My Tickets</Text>
            <Text style={[styles.subtitle, { color: dashboardColors.textSecondary }]}>{tickets.length} ticket{tickets.length !== 1 ? 's' : ''} found</Text>
          </View>
        </View>

        {/* Tickets List */}
        <View style={styles.section}>
          {tickets.map((ticket) => (
            <GlassCard key={ticket.id} variant="light" padding="lg" style={{ ...styles.ticketCard, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              <View style={styles.ticketHeader}>
                <View style={styles.ticketRouteInfo}>
                  <View style={[styles.routeBadge, { backgroundColor: colors.primary[500] }]}>
                    <Text style={styles.routeNumber}>{ticket.routeNumber}</Text>
                  </View>
                  <View style={styles.ticketInfo}>
                    <Text style={[styles.routeName, { color: dashboardColors.textPrimary }]}>{ticket.routeName}</Text>
                    <Text style={[styles.ticketDate, { color: dashboardColors.textSecondary }]}>
                      {new Date(ticket.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })} • {ticket.time}
                    </Text>
                  </View>
                </View>
                <StatusBadge 
                  status={ticket.status === 'active' ? 'active' : ticket.status === 'used' ? 'success' : 'idle'} 
                />
              </View>

              <View style={[styles.ticketDetails, { borderTopColor: dashboardColors.cardBorder }]}>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <MaterialCommunityIcons name="account" size={16} color={dashboardColors.textSecondary} />
                    <Text style={[styles.detailText, { color: dashboardColors.textSecondary }]}>{ticket.passengers} Passenger{ticket.passengers !== 1 ? 's' : ''}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <MaterialCommunityIcons name="currency-usd" size={16} color={dashboardColors.textSecondary} />
                    <Text style={[styles.detailText, { color: dashboardColors.textSecondary }]}>${ticket.price.toFixed(2)}</Text>
                  </View>
                </View>
              </View>

              {ticket.status === 'active' && (
                <TouchableOpacity
                  style={[styles.viewTicketButton, { backgroundColor: colors.success[500] }]}
                  onPress={() => {
                    console.log('View ticket:', ticket.id);
                  }}
                >
                  <MaterialCommunityIcons name="qrcode" size={20} color="#fff" />
                  <Text style={[styles.viewTicketText, { color: '#fff' }]}>View QR Code</Text>
                </TouchableOpacity>
              )}

              {ticket.status === 'expired' && (
                <View style={styles.expiredBadge}>
                  <Feather name="alert-circle" size={16} color={colors.error[500]} />
                  <Text style={styles.expiredText}>This ticket has expired</Text>
                </View>
              )}
            </GlassCard>
          ))}
        </View>

        {tickets.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="ticket-outline" size={64} color={dashboardColors.textMuted} />
            <Text style={[styles.emptyStateText, { color: dashboardColors.textPrimary }]}>No tickets found</Text>
            <Text style={[styles.emptyStateSubtext, { color: dashboardColors.textSecondary }]}>Book your first ticket to get started</Text>
            <TouchableOpacity
              style={[styles.bookButton, { backgroundColor: dashboardColors.primary }]}
              onPress={() => {
                navigation.dispatch(
                  CommonActions.navigate({
                    name: 'BookTicket',
                  })
                );
              }}
            >
              <Text style={[styles.bookButtonText, { color: '#fff' }]}>Book Ticket</Text>
            </TouchableOpacity>
          </View>
        )}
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
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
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
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  ticketRouteInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  routeBadge: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeNumber: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: '#fff',
  },
  ticketInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  ticketDate: {
    fontSize: fontSize.sm,
  },
  ticketDetails: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
  },
  viewTicketText: {
    fontSize: fontSize.sm2,
    fontWeight: fontWeight.semibold,
  },
  expiredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.error[500]}20`,
    marginTop: spacing.md,
  },
  expiredText: {
    fontSize: fontSize.sm,
    color: colors.error[500],
    fontWeight: fontWeight.medium,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['3xl'],
  },
  emptyStateText: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    marginTop: spacing.md,
  },
  emptyStateSubtext: {
    fontSize: fontSize.base,
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  bookButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    marginTop: spacing.md,
  },
  bookButtonText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
});

