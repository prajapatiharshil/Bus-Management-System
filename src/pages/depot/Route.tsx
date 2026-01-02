import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput, FlatList } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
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

export default function Route() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>()
  const { routes, addRoute, loadBusData } = useBusStore()
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  
  // State for add route modal
  const [showAddRouteModal, setShowAddRouteModal] = useState(false);
  const [routeName, setRouteName] = useState('');
  const [routeNumber, setRouteNumber] = useState('');
  const [routeColor, setRouteColor] = useState('#06B6D4');
  const [routePrice, setRoutePrice] = useState('2.50');
  const [stops, setStops] = useState<{id: string, name: string, lat: number, lng: number, passengersWaiting: number}[]>([]);
  const [newStopName, setNewStopName] = useState('');
  const [newStopLat, setNewStopLat] = useState('');
  const [newStopLng, setNewStopLng] = useState('');
  const [newStopPassengers, setNewStopPassengers] = useState('0');
  
  const handleAddRoute = async () => {
    if (!routeName || !routeNumber) {
      alert('Please fill in route name and number');
      return;
    }
    
    if (stops.length < 2) {
      alert('Please add at least 2 stops to the route');
      return;
    }
    
    try {
      const routeData = {
        name: routeName,
        number: routeNumber,
        stops: stops.map(stop => ({
          id: stop.id,
          name: stop.name,
          lat: parseFloat(stop.lat.toString()),
          lng: parseFloat(stop.lng.toString()),
          passengersWaiting: parseInt(stop.passengersWaiting.toString()) || 0
        })),
        color: routeColor,
        activeBuses: 0,
        totalDistance: calculateTotalDistance(stops),
        avgDuration: calculateAvgDuration(stops),
        price: parseFloat(routePrice) || 2.50,
      };
      
      await addRoute(routeData);
      
      // Reset form
      setRouteName('');
      setRouteNumber('');
      setRouteColor('#06B6D4');
      setRoutePrice('2.50');
      setStops([]);
      setNewStopName('');
      setNewStopLat('');
      setNewStopLng('');
      setNewStopPassengers('0');
      setShowAddRouteModal(false);
      
      alert('Route added successfully!');
    } catch (error) {
      console.error('Error adding route:', error);
      alert('Error adding route. Please try again.');
    }
  };
  
  const handleAddStop = () => {
    if (!newStopName || !newStopLat || !newStopLng) {
      alert('Please fill in all stop details');
      return;
    }
    
    const newStop = {
      id: `s${Date.now()}`,
      name: newStopName,
      lat: parseFloat(newStopLat),
      lng: parseFloat(newStopLng),
      passengersWaiting: parseInt(newStopPassengers) || 0
    };
    
    setStops([...stops, newStop]);
    setNewStopName('');
    setNewStopLat('');
    setNewStopLng('');
    setNewStopPassengers('0');
  };
  
  const handleRemoveStop = (id: string) => {
    setStops(stops.filter(stop => stop.id !== id));
  };
  
  // Simple distance calculation between stops (in km)
  const calculateTotalDistance = (stops: any[]) => {
    if (stops.length < 2) return 0;
    
    let totalDistance = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      const stop1 = stops[i];
      const stop2 = stops[i + 1];
      // Simple distance calculation using lat/lng (not accurate for real use)
      const distance = Math.sqrt(
        Math.pow(stop2.lat - stop1.lat, 2) + 
        Math.pow(stop2.lng - stop1.lng, 2)
      ) * 100; // Convert to km approximation
      totalDistance += distance;
    }
    return parseFloat(totalDistance.toFixed(1));
  };
  
  // Calculate average duration based on stops and distance
  const calculateAvgDuration = (stops: any[]) => {
    if (stops.length < 2) return 0;
    
    const distance = calculateTotalDistance(stops);
    // Assume average speed of 30 km/h and 2 min per stop
    const travelTime = (distance / 30) * 60; // in minutes
    const stopTime = (stops.length - 1) * 2; // 2 min per stop (excluding last stop)
    return Math.round(travelTime + stopTime);
  };
  
  const routeColors = [
    '#06B6D4', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#EC4899', '#3B82F6', '#F97316'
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
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Depot' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Route Management</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.info[500] }]}>
                <MaterialCommunityIcons name="routes" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>
                Route Overview
              </Text>
            </View>
            <View style={styles.headerActionsContainer}>
              <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.success[500] }]} onPress={() => setShowAddRouteModal(true)}>
                <Feather name="plus" size={16} color="#fff" />
                <Text style={[styles.addButtonText, { color: '#fff' }]} numberOfLines={1}>
                  Add Route
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.filterButton, { borderColor: dashboardColors.cardBorder }]}>
                <Feather name="filter" size={16} color={dashboardColors.textPrimary} />
                <Text style={[styles.filterButtonText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                  Filter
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
                <View style={styles.tableHeaderCellRoute}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Route</Text>
                </View>
                <View style={styles.tableHeaderCellStops}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Stops</Text>
                </View>
                <View style={styles.tableHeaderCellDistance}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Distance</Text>
                </View>
                <View style={styles.tableHeaderCellDuration}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Duration</Text>
                </View>
                <View style={styles.tableHeaderCellPrice}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary }]}>Price</Text>
                </View>
                <View style={styles.tableHeaderCellBuses}>
                  <Text style={[styles.tableHeaderText, { color: dashboardColors.textSecondary, textAlign: 'right' }]}>Buses</Text>
                </View>
              </View>
              {routes.map((route) => (
                <View key={route.id} style={[styles.tableRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                  <View style={styles.tableCellRoute}>
                    <View style={styles.routeCellContent}>
                      <View style={[styles.routeBadge, { backgroundColor: route.color }]}>
                        <Text style={styles.routeNumber}>{route.number}</Text>
                      </View>
                      <Text style={[styles.routeNameText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                        {route.name}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.tableCellStops}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {route.stops.length}
                    </Text>
                  </View>
                  <View style={styles.tableCellDistance}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      {route.totalDistance} km
                    </Text>
                  </View>
                  <View style={styles.tableCellDuration}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      ~{route.avgDuration} min
                    </Text>
                  </View>
                  <View style={styles.tableCellPrice}>
                    <Text style={[styles.tableCellText, { color: dashboardColors.textPrimary }]} numberOfLines={1}>
                      ${route.price?.toFixed(2) || '0.00'}
                    </Text>
                  </View>
                  <View style={styles.tableCellBuses}>
                    <Text style={[styles.busesText, { color: colors.success[500] }]} numberOfLines={1}>
                      {route.activeBuses}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      
      {/* Add Route Modal */}
      <Modal
        visible={showAddRouteModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAddRouteModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Route</Text>
            
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Route Name *</Text>
                <TextInput
                  style={styles.input}
                  value={routeName}
                  onChangeText={setRouteName}
                  placeholder="e.g., Central - Riverside Express"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Route Number *</Text>
                <TextInput
                  style={styles.input}
                  value={routeNumber}
                  onChangeText={setRouteNumber}
                  placeholder="e.g., A1"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Route Color</Text>
                <View style={styles.colorSelector}>
                  {routeColors.map((color) => (
                    <TouchableOpacity
                      key={color}
                      style={[
                        styles.colorOption,
                        routeColor === color && styles.colorOptionSelected,
                        { backgroundColor: color }
                      ]}
                      onPress={() => setRouteColor(color)}
                    />
                  ))}
                </View>
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Price ($)</Text>
                <TextInput
                  style={styles.input}
                  value={routePrice}
                  onChangeText={setRoutePrice}
                  placeholder="e.g., 2.50"
                  placeholderTextColor={dashboardColors.textMuted}
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Add Stop</Text>
                <View style={styles.stopForm}>
                  <TextInput
                    style={[styles.input, styles.stopInput]}
                    value={newStopName}
                    onChangeText={setNewStopName}
                    placeholder="Stop name"
                    placeholderTextColor={dashboardColors.textMuted}
                  />
                  <View style={styles.coordsRow}>
                    <TextInput
                      style={[styles.input, styles.coordInput]}
                      value={newStopLat}
                      onChangeText={setNewStopLat}
                      placeholder="Lat"
                      placeholderTextColor={dashboardColors.textMuted}
                      keyboardType="numeric"
                    />
                    <TextInput
                      style={[styles.input, styles.coordInput]}
                      value={newStopLng}
                      onChangeText={setNewStopLng}
                      placeholder="Lng"
                      placeholderTextColor={dashboardColors.textMuted}
                      keyboardType="numeric"
                    />
                  </View>
                  <TextInput
                    style={[styles.input, styles.stopInput]}
                    value={newStopPassengers}
                    onChangeText={setNewStopPassengers}
                    placeholder="Passengers waiting"
                    placeholderTextColor={dashboardColors.textMuted}
                    keyboardType="numeric"
                  />
                  <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.info[500] }]} onPress={handleAddStop}>
                    <Feather name="plus" size={16} color="#fff" />
                    <Text style={[styles.addButtonText, { color: '#fff' }]}>Add Stop</Text>
                  </TouchableOpacity>
                </View>
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Stops ({stops.length})</Text>
                {stops.length > 0 ? (
                  <FlatList
                    data={stops}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                      <View style={styles.stopItem}>
                        <Text style={{ color: dashboardColors.textPrimary }}>{item.name}</Text>
                        <TouchableOpacity onPress={() => handleRemoveStop(item.id)}>
                          <Feather name="x" size={18} color={colors.error[500]} />
                        </TouchableOpacity>
                      </View>
                    )}
                  />
                ) : (
                  <Text style={[styles.inputLabel, { color: dashboardColors.textMuted }]}>No stops added yet</Text>
                )}
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => setShowAddRouteModal(false)}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextSecondary]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleAddRoute}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Add Route</Text>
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
  tableScrollContainer: {
    marginHorizontal: -spacing.lg,
  },
  tableScrollContent: {
    paddingHorizontal: spacing.lg,
  },
  tableContainer: {
    gap: 0,
    minWidth: 780,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.sm,
  },
  tableHeaderCellRoute: {
    width: 180,
  },
  tableHeaderCellStops: {
    width: 80,
  },
  tableHeaderCellDistance: {
    width: 100,
  },
  tableHeaderCellDuration: {
    width: 100,
  },
  tableHeaderCellBuses: {
    width: 80,
    alignItems: 'flex-end',
  },
  tableHeaderCellPrice: {
    width: 80,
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
  tableCellRoute: {
    width: 180,
    justifyContent: 'center',
  },
  tableCellStops: {
    width: 80,
    justifyContent: 'center',
  },
  tableCellDistance: {
    width: 100,
    justifyContent: 'center',
  },
  tableCellDuration: {
    width: 100,
    justifyContent: 'center',
  },
  tableCellBuses: {
    width: 80,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  tableCellPrice: {
    width: 80,
    justifyContent: 'center',
  },
  routeCellContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
  routeNameText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    flexShrink: 1,
  },
  tableCellText: {
    fontSize: fontSize.xs,
    flexShrink: 1,
  },
  busesText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.96)',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: dashboardColors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '90%',
    maxWidth: 600,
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
  stopForm: {
    gap: spacing.sm,
  },
  stopInput: {
    width: '100%',
  },
  coordsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  coordInput: {
    flex: 1,
  },
  colorSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  colorOption: {
    width: 30,
    height: 30,
    borderRadius: borderRadius.full,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: '#fff',
  },
  stopItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: borderRadius.md,
    marginBottom: spacing.xs,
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
});