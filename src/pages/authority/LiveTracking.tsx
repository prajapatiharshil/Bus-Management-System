import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { useBusStore } from '@/store/busStore';

export default function LiveTracking() {
  const { buses } = useBusStore();

  return (
    <DashboardLayout>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="map" size={28} color="#06b6d4" />
            <Text style={styles.title}>Live Tracking</Text>
          </View>
          <Text style={styles.subtitle}>Real-time bus locations across the city</Text>
        </View>

        <GlassCard variant="dark" style={styles.mapCard}>
          <View style={styles.mapHeader}>
            <Text style={styles.sectionTitle}>City-Wide Map</Text>
            <View style={styles.mapActions}>
              <View style={styles.filterButton}>
                <MaterialCommunityIcons name="filter" size={16} color="#fff" />
                <Text style={styles.filterText}>Filter</Text>
              </View>
              <View style={styles.fullScreenButton}>
                <Text style={styles.fullScreenText}>Full Screen</Text>
              </View>
            </View>
          </View>

          <View style={styles.mapView}>
            {buses.map((bus, i) => (
              <View
                key={bus.id}
                style={[
                  styles.busMarker,
                  {
                    backgroundColor: bus.status === 'active' ? '#06b6d4' : '#6b7280',
                    left: `${20 + (i * 15) % 60}%`,
                    top: `${25 + (i * 12) % 50}%`,
                  },
                ]}
              >
                <MaterialCommunityIcons name="bus" size={14} color="#fff" />
              </View>
            ))}
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#06b6d4' }]} />
                <Text style={styles.legendText}>Active</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
                <Text style={styles.legendText}>Delayed</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#6b7280' }]} />
                <Text style={styles.legendText}>Idle</Text>
              </View>
            </View>
          </View>
        </GlassCard>

        <View style={styles.busesList}>
          <Text style={styles.sectionTitle}>Active Buses</Text>
          {buses.filter(b => b.status === 'active').map((bus) => (
            <GlassCard key={bus.id} variant="dark" style={styles.busCard}>
              <View style={styles.busCardContent}>
                <View style={styles.busInfo}>
                  <View style={[styles.busIconContainer, { backgroundColor: '#06b6d420' }]}>
                    <MaterialCommunityIcons name="bus" size={24} color="#06b6d4" />
                  </View>
                  <View style={styles.busDetails}>
                    <Text style={styles.busNumber}>{bus.number}</Text>
                    <Text style={styles.busRoute}>{bus.routeName}</Text>
                  </View>
                </View>
                <View style={styles.busStats}>
                  <Text style={styles.passengerCount}>{bus.currentPassengers} passengers</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Active</Text>
                  </View>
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
  mapCard: {
    padding: 24,
    marginBottom: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  mapActions: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  filterText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  fullScreenButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
  },
  fullScreenText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  mapView: {
    height: 300,
    borderRadius: 12,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
    overflow: 'hidden',
  },
  busMarker: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legend: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  busesList: {
    gap: 12,
  },
  busCard: {
    padding: 16,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    marginBottom: 12,
  },
  busCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  busInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  busIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  busDetails: {
    flex: 1,
  },
  busNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  busRoute: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
  },
  busStats: {
    alignItems: 'flex-end',
    gap: 8,
  },
  passengerCount: {
    fontSize: 14,
    color: '#9ca3af',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#10b981',
  },
});

