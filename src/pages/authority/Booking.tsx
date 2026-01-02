import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { useBusStore } from '@/store/busStore';
import { useAuthStore } from '@/store/authStore';
import { dbService } from '@/lib/firebaseService';

export default function Booking() {
  const { user } = useAuthStore();
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const allTickets = await dbService.tickets.getAll();
        setTickets(allTickets);
      } catch (error) {
        console.error('Error fetching tickets:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTickets();
  }, []);
  
  const totalBookings = tickets.length;
  const confirmedBookings = tickets.filter(t => t.status === 'active' || t.status === 'completed').length;
  const totalRevenue = tickets.reduce((sum, ticket) => sum + (ticket.fare || 0), 0);
  
  return (
    <DashboardLayout>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="ticket" size={28} color="#06b6d4" />
            <Text style={styles.title}>Booking Management</Text>
          </View>
          <Text style={styles.subtitle}>View and manage all ticket bookings</Text>
        </View>

        <View style={styles.statsRow}>
          <GlassCard variant="dark" style={styles.statCard}>
            <Text style={styles.statValue}>{totalBookings}</Text>
            <Text style={styles.statLabel}>Total Bookings</Text>
          </GlassCard>
          <GlassCard variant="dark" style={styles.statCard}>
            <Text style={styles.statValue}>{confirmedBookings}</Text>
            <Text style={styles.statLabel}>Confirmed</Text>
          </GlassCard>
          <GlassCard variant="dark" style={styles.statCard}>
            <Text style={styles.statValue}>${totalRevenue.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Revenue</Text>
          </GlassCard>
        </View>

        <View style={styles.bookingsList}>
          <Text style={styles.sectionTitle}>Recent Bookings</Text>
          {tickets.map((ticket) => (
            <GlassCard key={ticket.id} variant="dark" style={styles.bookingCard}>
              <View style={styles.bookingHeader}>
                <View style={styles.bookingInfo}>
                  <Text style={styles.routeName}>Route {ticket.fromStop?.name?.charAt(0) + ticket.toStop?.name?.charAt(0) || 'N/A'}</Text>
                  <Text style={styles.passengerName}>{ticket.passengerId}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  ticket.status === 'active' || ticket.status === 'booked' ? styles.statusConfirmed : styles.statusPending
                ]}>
                  <Text style={[
                    styles.statusText,
                    ticket.status === 'active' || ticket.status === 'booked' ? styles.statusTextConfirmed : styles.statusTextPending
                  ]}>
                    {ticket.status}
                  </Text>
                </View>
              </View>
              <View style={styles.bookingDetails}>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="seat" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>1 seat</Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="calendar" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>
                    {ticket.bookedAt ? new Date(ticket.bookedAt).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: '2-digit', 
                      day: '2-digit' 
                    }) : 'N/A'}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialCommunityIcons name="currency-usd" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>${ticket.fare?.toFixed(2) || '0.00'}</Text>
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
    backgroundColor: '#0f172a',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
  bookingsList: {
    gap: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  bookingCard: {
    padding: 16,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    marginBottom: 12,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bookingInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  passengerName: {
    fontSize: 14,
    color: '#9ca3af',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: 'rgb(16, 185, 129)',
  },
  statusPending: {
    backgroundColor: 'rgba(245, 159, 11, 0.6)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextConfirmed: {
    color: '#10b981',
  },
  statusTextPending: {
    color: '#f59e0b',
  },
  bookingDetails: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#9ca3af',
  },
});

