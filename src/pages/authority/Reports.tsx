import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';

const reports = [
  { id: 1, title: 'Daily Revenue Report', date: '2024-01-15', type: 'revenue', status: 'ready' },
  { id: 2, title: 'Route Performance Analysis', date: '2024-01-14', type: 'performance', status: 'ready' },
  { id: 3, title: 'Passenger Statistics', date: '2024-01-13', type: 'statistics', status: 'generating' },
];

export default function Reports() {
  return (
    <DashboardLayout>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <MaterialCommunityIcons name="trending-up" size={28} color="#06b6d4" />
            <Text style={styles.title}>Reports</Text>
          </View>
          <Text style={styles.subtitle}>View and generate system reports</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.generateButton}>
            <MaterialCommunityIcons name="file-document-edit" size={20} color="#fff" />
            <Text style={styles.generateButtonText}>Generate Report</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.reportsList}>
          {reports.map((report) => (
            <GlassCard key={report.id} variant="dark" style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <View style={styles.reportInfo}>
                  <MaterialCommunityIcons 
                    name={report.type === 'revenue' ? 'currency-usd' : 
                          report.type === 'performance' ? 'chart-line' : 
                          'chart-bar'} 
                    size={24} 
                    color="#06b6d4" 
                  />
                  <View style={styles.reportText}>
                    <Text style={styles.reportTitle}>{report.title}</Text>
                    <Text style={styles.reportDate}>{report.date}</Text>
                  </View>
                </View>
                <View style={[
                  styles.statusBadge,
                  report.status === 'ready' ? styles.statusReady : styles.statusGenerating
                ]}>
                  <Text style={[
                    styles.statusText,
                    report.status === 'ready' ? styles.statusTextReady : styles.statusTextGenerating
                  ]}>
                    {report.status}
                  </Text>
                </View>
              </View>
              <View style={styles.reportActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons name="eye" size={16} color="#06b6d4" />
                  <Text style={styles.actionButtonText}>View</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialCommunityIcons name="download" size={16} color="#06b6d4" />
                  <Text style={styles.actionButtonText}>Download</Text>
                </TouchableOpacity>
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
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  reportsList: {
    gap: 16,
  },
  reportCard: {
    padding: 16,
    backgroundColor: 'rgba(15, 23, 42, 1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.2)',
    marginBottom: 12,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  reportInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  reportText: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  reportDate: {
    fontSize: 14,
    color: '#9ca3af',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusReady: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  statusGenerating: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusTextReady: {
    color: '#10b981',
  },
  statusTextGenerating: {
    color: '#f59e0b',
  },
  reportActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(6, 182, 212, 0.3)',
  },
  actionButtonText: {
    color: '#06b6d4',
    fontSize: 14,
    fontWeight: '500',
  },
});

