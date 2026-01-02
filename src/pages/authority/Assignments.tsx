import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';

const assignments = [
  { id: 1, type: 'Route Assignment', route: 'A1', driver: 'John Doe', bus: 'BUS-001', status: 'active', time: '2 hours ago' },
  { id: 2, type: 'Driver Shift', route: 'B2', driver: 'Jane Smith', bus: 'BUS-005', status: 'pending', time: '1 hour ago' },
  { id: 3, type: 'Conductor Assignment', route: 'C3', driver: 'Mike Johnson', bus: 'BUS-007', status: 'completed', time: '3 hours ago' },
];

export default function Assignments() {
  return (
    <DashboardLayout>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="clipboard-list" size={28} color="#06b6d4" />
            <Text style={styles.title}>Assignments</Text>
          </View>
          <Text style={styles.subtitle}>Manage driver and conductor assignments</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.addButton}>
            <MaterialCommunityIcons name="plus" size={20} color="#fff" />
            <Text style={styles.addButtonText}>New Assignment</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.assignmentsList}>
          {assignments.map((assignment) => (
            <GlassCard key={assignment.id} variant="dark" style={styles.assignmentCard}>
              <View style={styles.assignmentHeader}>
                <View style={styles.assignmentType}>
                  <MaterialCommunityIcons name="clipboard-text" size={20} color="#06b6d4" />
                  <Text style={styles.assignmentTypeText}>{assignment.type}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  assignment.status === 'active' ? styles.statusActive :
                  assignment.status === 'pending' ? styles.statusPending :
                  styles.statusCompleted
                ]}>
                  <Text style={[
                    styles.statusText,
                    assignment.status === 'active' ? styles.statusTextActive :
                    assignment.status === 'pending' ? styles.statusTextPending :
                    styles.statusTextCompleted
                  ]}>
                    {assignment.status}
                  </Text>
                </View>
              </View>
              <View style={styles.assignmentDetails}>
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="map-marker" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>Route: {assignment.route}</Text>
                </View>
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="account" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>Driver: {assignment.driver}</Text>
                </View>
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="bus" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>Bus: {assignment.bus}</Text>
                </View>
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="clock-outline" size={16} color="#9ca3af" />
                  <Text style={styles.detailText}>{assignment.time}</Text>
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
  actions: {
    marginBottom: 24,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  assignmentsList: {
    gap: 16,
  },
  assignmentCard: {
    padding: 16,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    marginBottom: 12,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  assignmentType: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  assignmentTypeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  statusPending: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  statusCompleted: {
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextActive: {
    color: '#10b981',
  },
  statusTextPending: {
    color: '#f59e0b',
  },
  statusTextCompleted: {
    color: '#06b6d4',
  },
  assignmentDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#9ca3af',
  },
});

