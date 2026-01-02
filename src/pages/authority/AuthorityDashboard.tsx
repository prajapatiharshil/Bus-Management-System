import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { 
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const recentComplaints = [
  { id: 1, type: 'Delay', route: 'A1', status: 'pending', time: '2 hours ago' },
  { id: 2, type: 'Overcrowding', route: 'B2', status: 'resolved', time: '5 hours ago' },
  { id: 3, type: 'Driver Behavior', route: 'C3', status: 'investigating', time: '1 day ago' },
];

const systemAlerts = [
  { id: 1, message: 'Bus BUS-007 requires immediate brake inspection', severity: 'high' },
  { id: 2, message: 'Route A1 experiencing higher than usual demand', severity: 'medium' },
  { id: 3, message: 'System maintenance scheduled for tonight 2 AM', severity: 'low' },
];

export default function AuthorityDashboard() {
  const { buses, routes, loadBusData } = useBusStore();
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  const [searchQuery, setSearchQuery] = useState('');

  const activeBuses = buses.filter(b => b.status === 'active').length;
  const totalPassengers = buses.reduce((sum, bus) => sum + bus.currentPassengers, 0);
  const totalRevenue = buses.reduce((sum, bus) => sum + bus.todayRevenue, 0);

  const stats = [
    { icon: 'bus', label: 'Active Buses', value: activeBuses, total: buses.length, color: '#06b6d4' },
    { icon: 'map-marker', label: 'Routes Operating', value: routes.length, color: '#10b981' },
    { icon: 'account-group', label: 'Current Passengers', value: totalPassengers, color: '#a855f7' },
    { icon: 'trending-up', label: "Today's Revenue", value: totalRevenue, prefix: '$', color: '#f59e0b' },
    { icon: 'heart-pulse', label: 'System Health', value: 98, suffix: '%', color: '#fb7185' },
  ];

  const quickActions = [
    { icon: 'ticket', label: 'Book Ticket', color: '#06b6d4' },
    { icon: 'bus', label: 'Assign Bus', color: '#10b981' },
    { icon: 'account-group', label: 'Manage Staff', color: '#a855f7' },
    { icon: 'file-document', label: 'Reports', color: '#f59e0b' },
  ];

  return (
    <DashboardLayout>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Command Center Header */}
        <View style={styles.header}>
          <View>
            <View style={styles.titleRow}>
              <MaterialCommunityIcons name="shield-check" size={32} color="#fb7185" />
              <Text style={styles.title}>Command Center</Text>
            </View>
            <Text style={styles.subtitle}>City Transport Authority • Real-time Operations</Text>
          </View>
          <View style={styles.headerActions}>
            <View style={styles.searchContainer}>
              <MaterialCommunityIcons name="magnify" size={20} color="#6b7280" style={styles.searchIcon} />
              <TextInput
                placeholder="Search buses, routes..."
                placeholderTextColor="#6b7280"
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={styles.searchInput}
              />
            </View>
            <PremiumButton variant="outline" style={styles.headerButton}>
              <MaterialCommunityIcons name="download" size={16} color="#fff" />
              <Text style={styles.buttonText}>Export</Text>
            </PremiumButton>
            <PremiumButton style={styles.headerButton}>
              <MaterialCommunityIcons name="chart-bar" size={16} color="#fff" />
              <Text style={styles.buttonText}>Reports</Text>
            </PremiumButton>
          </View>
        </View>

        {/* Real-time Stats - Vertical List like Passenger Dashboard */}
        <View style={styles.statsSection}>
          {stats.map((stat, index) => (
            <GlassCard 
              key={stat.label} 
              variant="light" 
              padding="md" 
              style={{ ...styles.statCard, backgroundColor: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.1)' }}
            >
              <View style={styles.statRow}>
                <View style={styles.statLeft}>
                  <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}20` }]}>
                    <MaterialCommunityIcons name={stat.icon as any} size={24} color={stat.color} />
                  </View>
                  <View style={styles.statInfo}>
                    <AnimatedCounter 
                      value={stat.value} 
                      prefix={stat.prefix}
                      suffix={stat.total ? `/${stat.total}` : stat.suffix}
                      style={styles.statValue}
                    />
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                </View>
                <MaterialCommunityIcons name="check-circle" size={20} color="#10b981" />
              </View>
            </GlassCard>
          ))}
        </View>

        {/* Main Grid */}
        <View style={styles.mainGrid}>
          {/* City Map */}
          <View style={styles.mapContainer}>
            <GlassCard variant="dark" style={styles.mapCard}>
              <View style={styles.mapHeader}>
                <View style={styles.mapTitleRow}>
                  <MaterialCommunityIcons name="map" size={20} color="#06b6d4" />
                  <Text style={styles.sectionTitle}>City-Wide Tracking</Text>
                </View>
                <View style={styles.mapActions}>
                  <PremiumButton variant="outline" size="sm">
                    <MaterialCommunityIcons name="filter" size={14} color="#fff" />
                    <Text style={styles.smallButtonText}>Filter</Text>
                  </PremiumButton>
                  <PremiumButton size="sm">
                    <Text style={styles.smallButtonText}>Full Screen</Text>
                  </PremiumButton>
                </View>
              </View>

              <View style={styles.mapView}>
                {/* Bus markers */}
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
                    <MaterialCommunityIcons name="bus" size={12} color="#fff" />
                  </View>
                ))}

                {/* Legend */}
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
          </View>

          {/* Alerts & Activity */}
          <View style={styles.sidebar}>
            {/* System Alerts */}
            <GlassCard variant="dark" style={styles.alertCard}>
              <View style={styles.alertHeader}>
                <MaterialCommunityIcons name="alert" size={20} color="#f59e0b" />
                <Text style={styles.sectionTitle}>System Alerts</Text>
              </View>
              <View style={styles.alertsList}>
                {systemAlerts.map((alert) => (
                  <View
                    key={alert.id}
                    style={[
                      styles.alertItem,
                      alert.severity === 'high' 
                        ? styles.alertHigh
                        : alert.severity === 'medium'
                        ? styles.alertMedium
                        : styles.alertLow
                    ]}
                  >
                    <View style={[
                      styles.alertIconContainer,
                      alert.severity === 'high' 
                        ? styles.alertIconHigh
                        : alert.severity === 'medium'
                        ? styles.alertIconMedium
                        : styles.alertIconLow
                    ]}>
                      <MaterialCommunityIcons 
                        name="alert" 
                        size={14} 
                        color={alert.severity === 'high' ? '#ef4444' : alert.severity === 'medium' ? '#f59e0b' : '#6b7280'} 
                      />
                    </View>
                    <Text style={styles.alertText}>{alert.message}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>
            
            {/* Quick Actions */}
            <GlassCard variant="dark" style={styles.actionsCard}>
              <View style={styles.actionsHeader}>
                <View style={[styles.actionsIconContainer, { backgroundColor: `${colors.warning[500]}20` }]}>
                  <MaterialCommunityIcons name="lightbulb" size={22} color={colors.warning[500]} />
                </View>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
              </View>
              <View style={styles.actionsList}>
                {quickActions.map((action) => (
                  <TouchableOpacity
                    key={action.label}
                    style={styles.actionButtonVertical}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.actionIconContainer, { backgroundColor: action.color }]}>
                      <MaterialCommunityIcons name={action.icon as any} size={28} color="#fff" />
                    </View>
                    <Text style={styles.actionLabelVertical}>{action.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>
          </View>
        </View>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          {/* Route Performance */}
          <View style={styles.performanceContainer}>
            <GlassCard variant="dark" style={styles.performanceCard}>
              <View style={styles.performanceHeader}>
                <View style={styles.performanceTitleRow}>
                  <MaterialCommunityIcons name="chart-bar" size={20} color="#a855f7" />
                  <Text style={styles.sectionTitle}>Route Performance</Text>
                </View>
                <View style={styles.selectContainer}>
                  <Text style={styles.selectText}>Today</Text>
                  <MaterialCommunityIcons name="chevron-down" size={16} color="#9ca3af" />
                </View>
              </View>

              <View style={styles.routesList}>
                {routes.map((route) => (
                  <View key={route.id} style={styles.routeItem}>
                    <View style={styles.routeHeader}>
                      <View style={styles.routeInfo}>
                        <View 
                          style={[styles.routeBadge, { backgroundColor: route.color }]}
                        >
                          <Text style={styles.routeNumber}>{route.number}</Text>
                        </View>
                        <View style={styles.routeTextContainer}>
                          <Text style={styles.routeName} numberOfLines={1} ellipsizeMode="tail">
                            {route.name}
                          </Text>
                          <Text style={styles.routeMeta} numberOfLines={1}>
                            {route.stops.length} stops • {route.totalDistance} km
                          </Text>
                        </View>
                      </View>
                      <View style={styles.routeRevenue}>
                        <Text style={styles.revenueAmount} numberOfLines={1}>
                          ${(Math.random() * 1000 + 500).toFixed(0)}
                        </Text>
                        <Text style={styles.revenueLabel} numberOfLines={1}>revenue</Text>
                      </View>
                    </View>
                    <View style={styles.routeStats}>
                      <View style={styles.routeStat}>
                        <Text style={styles.routeStatValue}>{route.activeBuses}</Text>
                        <Text style={styles.routeStatLabel}>Buses</Text>
                      </View>
                      <View style={styles.routeStat}>
                        <Text style={styles.routeStatValue}>{Math.floor(Math.random() * 500 + 200)}</Text>
                        <Text style={styles.routeStatLabel}>Passengers</Text>
                      </View>
                      <View style={styles.routeStat}>
                        <Text style={styles.routeStatValue}>{route.avgDuration}m</Text>
                        <Text style={styles.routeStatLabel}>Avg Time</Text>
                      </View>
                      <View style={styles.routeStat}>
                        <Text style={[styles.routeStatValue, { color: '#10b981' }]}>94%</Text>
                        <Text style={styles.routeStatLabel}>On-time</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </GlassCard>
          </View>

          {/* Recent Complaints */}
          <View style={styles.complaintsContainer}>
            <GlassCard variant="dark" style={styles.complaintsCard}>
              <View style={styles.complaintsHeader}>
                <MaterialCommunityIcons name="message-text" size={20} color="#fb7185" />
                <Text style={styles.sectionTitle}>Recent Complaints</Text>
              </View>

              <View style={styles.complaintsList}>
                {recentComplaints.map((complaint) => (
                  <View key={complaint.id} style={styles.complaintItem}>
                    <View style={styles.complaintHeader}>
                      <Text style={styles.complaintType}>{complaint.type}</Text>
                      <View style={[
                        styles.complaintStatus,
                        complaint.status === 'resolved' 
                          ? styles.statusResolved
                          : complaint.status === 'pending'
                          ? styles.statusPending
                          : styles.statusInvestigating
                      ]}>
                        <Text style={[
                          styles.complaintStatusText,
                          complaint.status === 'resolved' 
                            ? styles.statusTextResolved
                            : complaint.status === 'pending'
                            ? styles.statusTextPending
                            : styles.statusTextInvestigating
                        ]}>
                          {complaint.status}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.complaintMeta}>
                      <Text style={styles.complaintMetaText}>Route {complaint.route}</Text>
                      <Text style={styles.complaintMetaText}>{complaint.time}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <PremiumButton variant="outline" style={styles.viewAllButton}>
                <Text style={styles.buttonText}>View All Complaints</Text>
              </PremiumButton>
            </GlassCard>
          </View>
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
    marginBottom: 4,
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    flexWrap: 'wrap',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    flex: 1,
    minWidth: 200,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  smallButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  statsSection: {
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    width: '100%',
    borderWidth: 1,
    marginBottom: 0,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 16,
    color: '#9ca3af',
  },
  mainGrid: {
    gap: 24,
    marginBottom: 24,
  },
  mapContainer: {
    marginBottom: 24,
  },
  mapCard: {
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)', // dark card like other dashboards
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  mapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    flexWrap: 'wrap',
    gap: 12,
  },
  mapTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  mapActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    width: 24,
    height: 24,
    borderRadius: 12,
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
  sidebar: {
    gap: 24,
  },
  alertCard: {
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  alertsList: {
    gap: 12,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  alertHigh: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  alertMedium: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  alertLow: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  alertIconContainer: {
    padding: 6,
    borderRadius: 8,
  },
  alertIconHigh: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  alertIconMedium: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  alertIconLow: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  alertText: {
    flex: 1,
    fontSize: 14,
    color: '#d1d5db',
  },
  actionsCard: {
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  actionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  actionsIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsList: {
    gap: 12,
  },
  actionButtonVertical: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabelVertical: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    flex: 1,
  },
  bottomSection: {
    gap: 24,
  },
  performanceContainer: {
    marginBottom: 24,
  },
  performanceCard: {
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  performanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    flexWrap: 'wrap',
    gap: 12,
  },
  performanceTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
  },
  selectText: {
    fontSize: 14,
    color: '#d1d5db',
  },
  routesList: {
    gap: 16,
  },
  routeItem: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    flex: 1,
    minWidth: 0,
  },
  routeTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  routeBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  routeNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  routeName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 4,
  },
  routeMeta: {
    fontSize: 12,
    color: '#6b7280',
  },
  routeRevenue: {
    alignItems: 'flex-end',
    flexShrink: 0,
    minWidth: 80,
  },
  revenueAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: 2,
  },
  revenueLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  routeStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  routeStat: {
    alignItems: 'center',
  },
  routeStatValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  routeStatLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  complaintsContainer: {
    marginBottom: 24,
  },
  complaintsCard: {
    padding: 24,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
  },
  complaintsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  complaintsList: {
    gap: 16,
  },
  complaintItem: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  complaintHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  complaintType: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  complaintStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusResolved: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  statusPending: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  statusInvestigating: {
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
  },
  complaintStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextResolved: {
    color: '#10b981',
  },
  statusTextPending: {
    color: '#f59e0b',
  },
  statusTextInvestigating: {
    color: '#06b6d4',
  },
  complaintMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  complaintMetaText: {
    fontSize: 14,
    color: '#6b7280',
  },
  viewAllButton: {
    marginTop: 16,
    width: '100%',
  },
});
