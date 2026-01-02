import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';
import { useState, useEffect } from 'react';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};

export default function Bus() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>()
  const { buses, routes, addBus, loadBusData, loading } = useBusStore()
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  
  // State for add bus modal
  const [showAddBusModal, setShowAddBusModal] = useState(false);
  const [showRouteSelector, setShowRouteSelector] = useState(false);
  const [busNumber, setBusNumber] = useState('');
  const [selectedRouteId, setSelectedRouteId] = useState('');
  const [capacity, setCapacity] = useState('40');
  const [status, setStatus] = useState<'active' | 'idle' | 'maintenance' | 'breakdown'>('idle');
  
  const handleAddBus = async () => {
    if (!busNumber || !selectedRouteId) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      const selectedRoute = routes.find(r => r.id === selectedRouteId);
      if (!selectedRoute) {
        alert('Selected route not found');
        return;
      }
      
      const newBus = {
        number: busNumber,
        routeId: selectedRoute.id,
        routeName: selectedRoute.name,
        driverId: '', // No driver assigned initially
        driverName: '',
        conductorId: '', // No conductor assigned initially
        conductorName: '',
        currentLat: selectedRoute.stops[0]?.lat || 0,
        currentLng: selectedRoute.stops[0]?.lng || 0,
        heading: 0,
        speed: 0,
        status,
        crowdLevel: 'low' as 'low' | 'medium' | 'high',
        capacity: parseInt(capacity) || 40,
        currentPassengers: 0,
        nextStop: selectedRoute.stops[0] || { id: 's1', name: 'Default Stop', lat: 0, lng: 0, passengersWaiting: 0 },
        eta: 0,
        todayRevenue: 0,
        todayTrips: 0,
      };
      
      await addBus(newBus);
      
      // Reset form
      setBusNumber('');
      setSelectedRouteId('');
      setCapacity('40');
      setStatus('idle');
      setShowAddBusModal(false);
      
      alert('Bus added successfully!');
    } catch (error) {
      console.error('Error adding bus:', error);
      alert('Error adding bus. Please try again.');
    }
  };

  return (
    <DashboardLayout>
      <ScrollView 
        style={{ ...styles.container, backgroundColor: dashboardColors.background }} 
        contentContainerStyle={{ ...styles.contentContainer, backgroundColor: dashboardColors.background }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Depot' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Bus Management</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.info[500] }]}>
                <MaterialCommunityIcons name="bus" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>
                Bus Overview
              </Text>
            </View>
            <View style={styles.headerActionsContainer}>
              <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.success[500] }]} onPress={() => setShowAddBusModal(true)}>
                <Feather name="plus" size={16} color="#fff" />
                <Text style={[styles.addButtonText, { color: '#fff' }]} numberOfLines={1}>
                  Add Bus
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.filterButton, { borderColor: dashboardColors.cardBorder }]} onPress={loadBusData}>  
                <Feather name="refresh-cw" size={16} color={dashboardColors.textPrimary} />
                <Text style={[styles.filterButtonText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                  Refresh
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={true}
            style={styles.tableScrollContainer}
            contentContainerStyle={styles.tableScrollContent}
          >
            <View style={styles.tableContainer}>
              <View style={[styles.tableHeader, { borderBottomColor: dashboardColors.cardBorder }]}>
                <View style={styles.tableHeaderCellBus}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Bus</Text>
                </View>
                <View style={styles.tableHeaderCellRoute}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Route</Text>
                </View>
                <View style={styles.tableHeaderCellDriver}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Driver</Text>
                </View>
                <View style={styles.tableHeaderCellStatus}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Status</Text>
                </View>
                <View style={styles.tableHeaderCellRevenue}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary, textAlign: 'right' }]}>Revenue</Text>
                </View>
              </View>
              {buses.map((bus) => (
                <View key={bus.id} style={[styles.tableRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                  <View style={styles.tableCellBus}>
                    <View style={styles.busCellContent}>
                      <View style={[styles.busIconSmall, { backgroundColor: colors.info[500] }]}>
                        <MaterialCommunityIcons name="bus" size={16} color="#fff" />
                      </View>
                      <Text style={[styles.busNumberText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                        {bus.number}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.tableCellRoute}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {bus.routeName}
                    </Text>
                  </View>
                  <View style={styles.tableCellDriver}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {bus.driverName}
                    </Text>
                  </View>
                  <View style={styles.tableCellStatus}>
                    <StatusBadge status={bus.status} size="sm" />
                  </View>
                  <View style={styles.tableCellRevenue}>
                    <Text style={[styles.revenueText, { color: colors.success[500] }]} numberOfLines={1}>
                      ${bus.todayRevenue.toFixed(2)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      
      {/* Add Bus Modal */}
      <Modal
        visible={showAddBusModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAddBusModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Bus</Text>
            
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Bus Number *</Text>
                <TextInput
                  style={styles.input}
                  value={busNumber}
                  onChangeText={setBusNumber}
                  placeholder="e.g., BUS-001"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Route *</Text>
                {loading ? (
                  <View style={[styles.routeSelector, { borderColor: dashboardColors.cardBorder, justifyContent: 'center' }]}>  
                    <Text style={{ color: dashboardColors.textMuted }}>Loading routes...</Text>
                  </View>
                ) : routes.length === 0 ? (
                  <View style={[styles.routeSelector, { borderColor: dashboardColors.cardBorder, justifyContent: 'center' }]}>  
                    <Text style={{ color: dashboardColors.textMuted }}>No routes available. Please create routes first.</Text>
                  </View>
                ) : (
                  <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    style={styles.routeButtonsContainer}
                    contentContainerStyle={styles.routeButtonsContent}
                  >
                    {routes.map((route) => (
                      <TouchableOpacity
                        key={route.id}
                        style={[
                          styles.routeButton, 
                          selectedRouteId === route.id && styles.routeButtonSelected,
                          { backgroundColor: route.color }
                        ]}
                        onPress={() => setSelectedRouteId(route.id)}
                      >
                        <Text style={styles.routeButtonText}>
                          {route.number}
                        </Text>
                        <Text style={styles.routeButtonName} numberOfLines={1}>
                          {route.name}
                        </Text>
                        <Text style={styles.routeButtonPrice}>
                          ${route.price?.toFixed(2) || '0.00'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </View>
              

              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Capacity</Text>
                <TextInput
                  style={styles.input}
                  value={capacity}
                  onChangeText={setCapacity}
                  placeholder="e.g., 40"
                  placeholderTextColor={dashboardColors.textMuted}
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Status</Text>
                <View style={styles.statusSelector}>
                  {(['idle', 'active', 'maintenance', 'breakdown'] as const).map((s) => (
                    <TouchableOpacity
                      key={s}
                      style={[
                        styles.statusOption,
                        status === s && styles.statusOptionSelected,
                        { borderColor: dashboardColors.cardBorder }
                      ]}
                      onPress={() => setStatus(s)}
                    >
                      <Text
                        style={[
                          styles.statusOptionText,
                          status === s && styles.statusOptionTextSelected
                        ]}
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => setShowAddBusModal(false)}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextSecondary]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleAddBus}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Add Bus</Text>
              </TouchableOpacity>
            </View>
          </View>
          
        </View>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    flex: 1,
  },
  headerActionsContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    flexShrink: 0,
  },
  addButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  routeSelectorContainer: {
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  routeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  routeDropdownContainer: {
    position: 'absolute',
    top: 45,
    left: 0,
    right: 0,
    backgroundColor: dashboardColors.card,
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
    borderRadius: borderRadius.md,
    zIndex: 10,
    maxHeight: 200,
    overflow: 'hidden',
  },
  routeDropdownList: {
    maxHeight: 160,
  },
  routeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: dashboardColors.cardBorder,
  },
  routeInfoContainer: {
    flex: 1,
    gap: spacing.xs,
  },
  routeBadge: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeNumber: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: '#fff',
  },
  closeButton: {
    padding: spacing.md,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: dashboardColors.cardBorder,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.94)',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: dashboardColors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '90%',
    maxWidth: 500,
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: dashboardColors.textPrimary,
    marginBottom: spacing.lg,
  },
  formContainer: {
    gap: spacing.md,
  },
  inputContainer: {
    gap: spacing.xs,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: dashboardColors.textSecondary,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    color: dashboardColors.textPrimary,
    fontSize: fontSize.sm,
  },
  statusSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  statusOption: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  statusOptionSelected: {
    backgroundColor: colors.info[500],
    borderColor: colors.info[500],
  },
  statusOptionText: {
    fontSize: fontSize.sm,
    color: dashboardColors.textPrimary,
  },
  statusOptionTextSelected: {
    color: '#fff',
    fontWeight: fontWeight.medium,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  modalButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  modalButtonPrimary: {
    backgroundColor: colors.success[500],
    borderColor: colors.success[500],
  },
  modalButtonSecondary: {
    borderColor: dashboardColors.cardBorder,
  },
  modalButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  modalButtonTextPrimary: {
    color: '#fff',
  },
  modalButtonTextSecondary: {
    color: dashboardColors.textPrimary,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    flexShrink: 0,
  },
  filterButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  routeButtonsContainer: {
    maxHeight: 120,
  },
  routeButtonsContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  routeButton: {
    minWidth: 100,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    alignItems: 'center',
  },
  routeButtonSelected: {
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  routeButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: '#ffffff',
    textAlign: 'center',
  },
  routeButtonName: {
    fontSize: fontSize.xs,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  routeButtonPrice: {
    fontSize: fontSize.xs,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: spacing.xs,
    opacity: 0.9,
  },
  tableScrollContainer: {
    marginHorizontal: -spacing.lg,
  },
  tableScrollContent: {
    paddingHorizontal: spacing.lg,
  },
  tableContainer: {
    gap: 0,
    minWidth: 600,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.sm,
  },
  tableHeaderCellBus: {
    width: 90,
  },
  tableHeaderCellRoute: {
    width: 180,
  },
  tableHeaderCellDriver: {
    width: 130,
  },
  tableHeaderCellStatus: {
    width: 80,
  },
  tableHeaderCellRevenue: {
    width: 100,
    alignItems: 'flex-end',
  },
  tableHeaderText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.sm,
    alignItems: 'center',
  },
  tableCellBus: {
    width: 90,
    justifyContent: 'center',
  },
  tableCellRoute: {
    width: 180,
    justifyContent: 'center',
  },
  tableCellDriver: {
    width: 130,
    justifyContent: 'center',
  },
  tableCellStatus: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  tableCellRevenue: {
    width: 100,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  busCellContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  busIconSmall: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  busNumberText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    flexShrink: 1,
  },
  tableCellText: {
    fontSize: fontSize.xs,
    flexShrink: 1,
  },
  revenueText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
});

