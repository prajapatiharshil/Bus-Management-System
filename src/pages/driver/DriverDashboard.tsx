import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated, Alert, Dimensions } from 'react-native';
import { 
  MaterialCommunityIcons,
  FontAwesome5,
  Feather,
  Ionicons,
} from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useBusStore } from '@/store/busStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const isSmallScreen = SCREEN_WIDTH < 375;

const scheduleStops = [
  { id: 1, name: 'Central Station', time: '08:00', status: 'completed', passengers: 12 },
  { id: 2, name: 'City Hall', time: '08:15', status: 'completed', passengers: 8 },
  { id: 3, name: 'Tech Park', time: '08:30', status: 'current', passengers: 0 },
  { id: 4, name: 'University Ave', time: '08:45', status: 'upcoming', passengers: 0 },
  { id: 5, name: 'Medical Center', time: '09:00', status: 'upcoming', passengers: 0 },
  { id: 6, name: 'Shopping District', time: '09:15', status: 'upcoming', passengers: 0 },
  { id: 7, name: 'Riverside Terminal', time: '09:35', status: 'upcoming', passengers: 0 },
];

export default function DriverDashboard() {
  const { buses } = useBusStore();
  const assignedBus = buses[0];
  const [tripStatus, setTripStatus] = useState<'idle' | 'active' | 'paused'>('idle');
  const [showSOS, setShowSOS] = useState(false);
  const pulseAnim = new Animated.Value(1);
  const [progressAnim] = useState(new Animated.Value(0));

  const handleStartTrip = () => {
    setTripStatus('active');
    Alert.alert('Success', 'Trip started successfully!');
  };

  const handleEndTrip = () => {
    setTripStatus('idle');
    Alert.alert('Success', 'Trip ended. Have a great day!');
  };

  const handleSOS = () => {
    setShowSOS(true);
    Alert.alert('Emergency', 'Emergency SOS activated! Help is on the way.');
    setTimeout(() => setShowSOS(false), 5000);
  };

  // Pulse animation for active trip indicator
  useEffect(() => {
    if (tripStatus === 'active') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 750,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 750,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [tripStatus]);

  // Progress bar animations
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 1000,
      delay: 500,
      useNativeDriver: false,
    }).start();
  }, []);

  const getProgressWidth = (value: number) => {
    return progressAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', `${value}%`],
    });
  };

  return (
    <DashboardLayout>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* Header with Trip Status */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>Driver Console</Text>
              {tripStatus === 'idle' ? (
                <TouchableOpacity onPress={handleStartTrip} style={styles.startTripButton}>
                  <MaterialCommunityIcons name="play" size={16} color="#fff" />
                  <Text style={styles.startTripText}>Start Trip</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={handleEndTrip} style={styles.endTripButton}>
                  <MaterialCommunityIcons name="stop" size={16} color="#fff" />
                  <Text style={styles.endTripText}>End Trip</Text>
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              onPress={handleSOS}
              style={[styles.sosButton, showSOS && styles.sosButtonActive]}
            >
              <Feather name="alert-triangle" size={16} color="#ef4444" />
              <Text style={styles.sosButtonText}>SOS</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.headerBottom}>
            <Text style={styles.subtitle}>
              Bus: <Text style={styles.busNumber}>{assignedBus?.number || 'No bus assigned'}</Text>
            </Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.subtitle}>Route: {assignedBus?.routeName || 'No route assigned'}</Text>
          </View>
        </View>

        {/* Trip Status Banner */}
        {tripStatus === 'active' && (
          <View style={styles.tripBanner}>
            <GlassCard style={styles.tripBannerCard}>
              <View style={styles.tripBannerContent}>
                <View style={styles.tripBannerLeft}>
                  <Animated.View
                    style={[
                      styles.tripIndicator,
                      { transform: [{ scale: pulseAnim }] },
                    ]}
                  />
                  <View>
                    <Text style={styles.tripBannerTitle}>Trip in Progress</Text>
                    <Text style={styles.tripBannerSubtitle}>GPS tracking active</Text>
                  </View>
                </View>
                <View style={styles.tripBannerStats}>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatLabel}>Duration</Text>
                    <Text style={styles.tripStatValue}>1h 24m</Text>
                  </View>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatLabel}>Distance</Text>
                    <Text style={styles.tripStatValue}>18.5 km</Text>
                  </View>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatLabel}>Speed</Text>
                    <Text style={styles.tripStatValue}>{assignedBus?.speed || 0} km/h</Text>
                  </View>
                </View>
              </View>
            </GlassCard>
          </View>
        )}

        {/* Stats - Vertical List */}
        <View style={styles.statsList}>
          <View style={[styles.statCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
            <View style={styles.statCardContent}>
              <View style={[styles.statIconContainer, { backgroundColor: '#06b6d4' }]}>
                <MaterialCommunityIcons name="account-group" size={24} color="#fff" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>
                  {(assignedBus?.currentPassengers || 0)}/{assignedBus?.capacity || 0}
                </Text>
                <Text style={styles.statLabel}>Passengers</Text>
              </View>
            </View>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
            <View style={styles.statCardContent}>
              <View style={[styles.statIconContainer, { backgroundColor: '#f59e0b' }]}>
                <Feather name="clock" size={24} color="#fff" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>
                  {assignedBus?.eta || 0} min
                </Text>
                <Text style={styles.statLabel}>Next Stop In</Text>
              </View>
            </View>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
            <View style={styles.statCardContent}>
              <View style={[styles.statIconContainer, { backgroundColor: '#10b981' }]}>
                <Feather name="navigation" size={24} color="#fff" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Stops Left</Text>
              </View>
            </View>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
            <View style={styles.statCardContent}>
              <View style={[styles.statIconContainer, { backgroundColor: '#8b5cf6' }]}>
                <MaterialCommunityIcons name="fuel" size={24} color="#fff" />
              </View>
              <View style={styles.statInfo}>
                <Text style={styles.statValue}>72%</Text>
                <Text style={styles.statLabel}>Fuel Level</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.mainContent}>
          {/* Route Timeline */}
          <View style={styles.timelineContainer}>
            <View style={[styles.timelineCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
              <View style={styles.timelineHeader}>
                <View style={[styles.timelineIconContainer, { backgroundColor: '#10b981' }]}>
                  <MaterialCommunityIcons name="navigation" size={20} color="#fff" />
                </View>
                <Text style={styles.timelineTitle}>Route Timeline</Text>
              </View>
              <View style={styles.timelineList}>
                {scheduleStops.map((stop, index) => (
                  <View key={stop.id} style={styles.timelineItem}>
                    <View style={styles.timelineItemContent}>
                      {/* Timeline connector */}
                      {index < scheduleStops.length - 1 && (
                        <View
                          style={[
                            styles.timelineConnector,
                            stop.status === 'completed' && styles.timelineConnectorActive,
                          ]}
                        />
                      )}
                      
                      <View
                        style={[
                          styles.timelineDot,
                          stop.status === 'completed' && styles.timelineDotCompleted,
                          stop.status === 'current' && styles.timelineDotCurrent,
                        ]}
                      >
                        {stop.status === 'completed' ? (
                          <Feather name="check" size={12} color="#fff" />
                        ) : (
                          <View style={styles.timelineDotInner} />
                        )}
                      </View>

                      <View style={styles.timelineItemInfo}>
                        <View style={styles.timelineItemHeader}>
                          <Text
                            style={[
                              styles.timelineItemName,
                              stop.status === 'current' && styles.timelineItemNameCurrent,
                            ]}
                          >
                            {stop.name}
                          </Text>
                          <Text style={styles.timelineItemTime}>{stop.time}</Text>
                        </View>
                        {stop.status === 'completed' && (
                          <Text style={styles.timelineItemPassengers}>
                            {stop.passengers} passengers boarded
                          </Text>
                        )}
                        {stop.status === 'current' && (
                          <View style={styles.timelineItemCurrent}>
                            <View style={styles.approachingBadge}>
                              <Text style={styles.approachingText}>Approaching</Text>
                            </View>
                            <Text style={styles.timelineItemEta}>~{assignedBus?.eta || 0} min away</Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Bus Status & Quick Actions */}
          <View style={styles.sidebar}>
            {/* Bus Health */}
            <View style={[styles.sidebarCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
              <View style={styles.sidebarHeader}>
                <View style={[styles.sidebarIconContainer, { backgroundColor: '#f59e0b' }]}>
                  <MaterialCommunityIcons name="lightning-bolt" size={20} color="#fff" />
                </View>
                <Text style={styles.sidebarTitle}>Bus Health</Text>
              </View>
              <View style={styles.healthList}>
                <View style={styles.healthItem}>
                  <View style={styles.healthItemHeader}>
                    <View style={styles.healthItemLabel}>
                      <MaterialCommunityIcons name="fuel" size={16} color="#9ca3af" />
                      <Text style={styles.healthItemLabelText}>Fuel</Text>
                    </View>
                    <Text style={styles.healthItemValue}>72%</Text>
                  </View>
                  <View style={styles.progressBarContainer}>
                    <Animated.View
                      style={[
                        styles.progressBar,
                        { width: getProgressWidth(72), backgroundColor: '#10b981' },
                      ]}
                    />
                  </View>
                </View>
                <View style={styles.healthItem}>
                  <View style={styles.healthItemHeader}>
                    <View style={styles.healthItemLabel}>
                      <MaterialCommunityIcons name="battery" size={16} color="#9ca3af" />
                      <Text style={styles.healthItemLabelText}>Battery</Text>
                    </View>
                    <Text style={styles.healthItemValue}>95%</Text>
                  </View>
                  <View style={styles.progressBarContainer}>
                    <Animated.View
                      style={[
                        styles.progressBar,
                        { width: getProgressWidth(95), backgroundColor: '#06b6d4' },
                      ]}
                    />
                  </View>
                </View>
                <View style={styles.healthItem}>
                  <View style={styles.healthItemHeader}>
                    <View style={styles.healthItemLabel}>
                      <MaterialCommunityIcons name="thermometer" size={16} color="#9ca3af" />
                      <Text style={styles.healthItemLabelText}>Engine Temp</Text>
                    </View>
                    <Text style={styles.healthItemValue}>68%</Text>
                  </View>
                  <View style={styles.progressBarContainer}>
                    <Animated.View
                      style={[
                        styles.progressBar,
                        { width: getProgressWidth(68), backgroundColor: '#f59e0b' },
                      ]}
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Quick Actions */}
            <View style={[styles.sidebarCard, { backgroundColor: 'rgba(255, 255, 255, 0.08)' }]}>
              <View style={styles.sidebarHeader}>
                <View style={[styles.sidebarIconContainer, { backgroundColor: '#06b6d4' }]}>
                  <MaterialCommunityIcons name="flash" size={20} color="#fff" />
                </View>
                <Text style={styles.sidebarTitle}>Quick Actions</Text>
              </View>
              <View style={styles.quickActions}>
                <TouchableOpacity style={styles.quickActionButton}>
                  <MaterialCommunityIcons name="radio" size={20} color="#06b6d4" />
                  <Text style={styles.quickActionText}>Contact Depot</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickActionButton}>
                  <MaterialCommunityIcons name="phone" size={20} color="#10b981" />
                  <Text style={styles.quickActionText}>Call Conductor</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.quickActionButton}>
                  <MaterialCommunityIcons name="map-marker" size={20} color="#f59e0b" />
                  <Text style={styles.quickActionText}>Report Issue</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Next Stop Card */}
            <View style={[styles.sidebarCard, styles.nextStopCard, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <View style={styles.nextStopHeader}>
                <View style={[styles.nextStopIconContainer, { backgroundColor: '#10b981' }]}>
                  <MaterialCommunityIcons name="map-marker" size={20} color="#fff" />
                </View>
                <Text style={styles.nextStopLabel}>Next Stop</Text>
              </View>
              <Text style={styles.nextStopName}>{assignedBus?.nextStop?.name || 'No stop assigned'}</Text>
              <Text style={styles.nextStopEta}>
                Arriving in {assignedBus?.eta || 0} minutes
              </Text>
              <View style={styles.nextStopFooter}>
                <Text style={styles.nextStopPassengers}>
                  <Text style={styles.nextStopPassengersValue}>{assignedBus?.nextStop?.passengersWaiting || 0}</Text> passengers waiting
                </Text>
              </View>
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
    padding: 16,
    gap: 24,
  },
  header: {
    marginBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    flexWrap: 'wrap',
  },
  title: {
    fontSize: isSmallScreen ? 20 : 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  subtitle: {
    fontSize: isSmallScreen ? 12 : 13,
    color: '#9ca3af',
  },
  busNumber: {
    color: '#10b981',
    fontWeight: '600',
  },
  separator: {
    color: '#4b5563',
    fontSize: 12,
  },
  startTripButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: isSmallScreen ? 12 : 14,
    paddingVertical: isSmallScreen ? 7 : 9,
    borderRadius: 8,
    backgroundColor: '#10b981',
  },
  startTripText: {
    color: '#fff',
    fontSize: isSmallScreen ? 12 : 13,
    fontWeight: '600',
  },
  endTripButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: isSmallScreen ? 12 : 14,
    paddingVertical: isSmallScreen ? 7 : 9,
    borderRadius: 8,
    backgroundColor: '#ef4444',
  },
  endTripText: {
    color: '#fff',
    fontSize: isSmallScreen ? 12 : 13,
    fontWeight: '600',
  },
  sosButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: isSmallScreen ? 10 : 12,
    paddingVertical: isSmallScreen ? 7 : 9,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1.5,
    borderColor: '#ef4444',
  },
  sosButtonActive: {
    backgroundColor: 'rgba(239, 68, 68, 0.25)',
  },
  sosButtonText: {
    color: '#ef4444',
    fontSize: isSmallScreen ? 11 : 12,
    fontWeight: '700',
  },
  tripBanner: {
    marginBottom: 8,
  },
  tripBannerCard: {
    padding: 16,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  tripBannerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tripBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  tripIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10b981',
  },
  tripBannerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
  },
  tripBannerSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  tripBannerStats: {
    flexDirection: 'row',
    gap: 24,
  },
  tripStat: {
    alignItems: 'center',
  },
  tripStatLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
  tripStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  statsList: {
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 0,
  },
  statCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  mainContent: {
    gap: 24,
  },
  timelineContainer: {
    marginBottom: 24,
  },
  timelineCard: {
    padding: 24,
    borderRadius: 12,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  timelineIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  timelineList: {
    gap: 16,
  },
  timelineItem: {
    position: 'relative',
  },
  timelineItemContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  timelineConnector: {
    position: 'absolute',
    left: 30,
    top: 60,
    width: 2,
    height: 32,
    backgroundColor: '#374151',
  },
  timelineConnectorActive: {
    backgroundColor: '#10b981',
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  timelineDotCompleted: {
    backgroundColor: '#10b981',
  },
  timelineDotCurrent: {
    backgroundColor: '#10b981',
    borderWidth: 4,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  timelineDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  timelineItemInfo: {
    flex: 1,
  },
  timelineItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineItemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  timelineItemNameCurrent: {
    color: '#10b981',
  },
  timelineItemTime: {
    fontSize: 14,
    color: '#9ca3af',
  },
  timelineItemPassengers: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  timelineItemCurrent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  approachingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderRadius: 12,
  },
  approachingText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '500',
  },
  timelineItemEta: {
    fontSize: 12,
    color: '#9ca3af',
  },
  sidebar: {
    gap: 24,
  },
  sidebarCard: {
    padding: 24,
    borderRadius: 12,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  sidebarIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  healthList: {
    gap: 16,
  },
  healthItem: {
    gap: 8,
  },
  healthItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthItemLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  healthItemLabelText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  healthItemValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  quickActions: {
    gap: 12,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 12,
    width: '100%',
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '500',
  },
  nextStopCard: {
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  nextStopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  nextStopIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextStopLabel: {
    fontSize: 14,
    color: '#9ca3af',
  },
  nextStopName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  nextStopEta: {
    fontSize: 16,
    fontWeight: '500',
    color: '#10b981',
  },
  nextStopFooter: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  nextStopPassengers: {
    fontSize: 14,
    color: '#9ca3af',
  },
  nextStopPassengersValue: {
    fontWeight: '500',
    color: '#fff',
  },
});
