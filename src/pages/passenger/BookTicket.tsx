import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import TicketConfirmation from '@/components/ui/TicketConfirmation';
import { useBusStore } from '@/store/busStore';
import { useAuthStore } from '@/store/authStore';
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

export default function BookTicket() {
  const navigation = useNavigation();
  const { routes, buses } = useBusStore();
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [passengerCount, setPassengerCount] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengerDetails, setPassengerDetails] = useState<Array<{name: string, age: number}>>([
    { name: '', age: 0 }
  ]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [ticketInfo, setTicketInfo] = useState<any>(null);

  // Update passenger details array when passenger count changes
  React.useEffect(() => {
    if (passengerDetails.length < passengerCount) {
      // Add new passenger entries
      const newPassengerDetails = [...passengerDetails];
      for (let i = passengerDetails.length; i < passengerCount; i++) {
        newPassengerDetails.push({ name: '', age: 0 });
      }
      setPassengerDetails(newPassengerDetails);
    } else if (passengerDetails.length > passengerCount) {
      // Remove extra passenger entries
      setPassengerDetails(passengerDetails.slice(0, passengerCount));
    }
  }, [passengerCount]);

  const { bookTicket } = useBusStore();
  
  const handleBookTicket = async () => {
    if (!selectedRoute) {
      console.log('Please select a route');
      return;
    }
    
    // Validate passenger details
    for (const passenger of passengerDetails) {
      if (!passenger.name.trim() || passenger.age <= 0) {
        console.log('Please enter valid passenger details');
        return;
      }
    }
    
    try {
      // Get the selected route details
      const selectedRouteDetails = routes.find(r => r.id === selectedRoute);
      if (!selectedRouteDetails) {
        console.log('Selected route not found');
        return;
      }
      
      // Get the user from auth store
      const user = useAuthStore.getState().user;
      if (!user) {
        console.log('User not authenticated');
        return;
      }
      
      // Get an available bus for the route
      const availableBus = buses.find(bus => bus.routeId === selectedRoute);
      
      const ticketData = {
        busId: availableBus?.id || '',
        passengerId: user.id,
        fromStop: selectedRouteDetails.stops[0],
        toStop: selectedRouteDetails.stops[selectedRouteDetails.stops.length - 1],
        status: 'booked' as const,
      };
      
      // Calculate fare based on route price and passenger count
      const totalFare = selectedRouteDetails.price * passengerCount;
      
      const newTicket = await bookTicket(ticketData, selectedRoute);
      
      console.log('Ticket booked successfully!');
      
      // Generate seat numbers (for demo purposes, using simple logic)
      const seatNumbers = Array.from({ length: passengerCount }, (_, i) => i + 1);
      
      // Set ticket info for confirmation display
      setTicketInfo({
        routeName: selectedRouteDetails.name,
        busNumber: availableBus?.number || 'BUS-001',
        boardingPoint: selectedRouteDetails.stops[0].name,
        droppingPoint: selectedRouteDetails.stops[selectedRouteDetails.stops.length - 1].name,
        journeyDate: selectedDate,
        journeyTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), // Current time as placeholder
        seatNumbers,
        passengers: passengerDetails,
        fare: totalFare,
        ticketId: 'TKT-' + Date.now().toString().slice(-6) // Generate a simple ticket ID
      });
      
      setBookingConfirmed(true);
    } catch (error) {
      console.error('Error booking ticket:', error);
    }
  };

  return (
    <DashboardLayout>
      {bookingConfirmed ? (
        <TicketConfirmation
          routeName={ticketInfo.routeName}
          busNumber={ticketInfo.busNumber}
          boardingPoint={ticketInfo.boardingPoint}
          droppingPoint={ticketInfo.droppingPoint}
          journeyDate={ticketInfo.journeyDate}
          journeyTime={ticketInfo.journeyTime}
          seatNumbers={ticketInfo.seatNumbers}
          passengers={ticketInfo.passengers}
          fare={ticketInfo.fare}
          ticketId={ticketInfo.ticketId}
          onClose={() => setBookingConfirmed(false)}
        />
      ) : (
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
              <Text style={{...styles.title, color: dashboardColors.textPrimary}}>Book Ticket</Text>
              <Text style={{...styles.subtitle, color: dashboardColors.textSecondary}}>Select your route and travel details</Text>
            </View>
          </View>

          {/* Route Selection */}
          <View style={styles.section}>
            <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              <View style={styles.cardTitleRow}>
                <MaterialCommunityIcons name="routes" size={24} color={dashboardColors.primary} />
                <Text style={{...styles.cardTitle, color: dashboardColors.textPrimary}}>Select Route</Text>
              </View>
              <View style={styles.routesList}>
                {routes.map((route) => (
                  <TouchableOpacity
                    key={route.id}
                    onPress={() => setSelectedRoute(route.id)}
                    style={{
                      ...styles.routeCard,
                      backgroundColor: dashboardColors.card,
                      borderColor: dashboardColors.cardBorder,
                      ...(selectedRoute === route.id ? { borderColor: dashboardColors.primary, backgroundColor: `${dashboardColors.primary}20` } : {})
                    }}
                  >
                    <View style={{...styles.routeBadge, backgroundColor: route.color}}>
                      <Text style={{...styles.routeNumber, color: '#fff'}}>{route.number}</Text>
                    </View>
                    <View style={styles.routeInfo}>
                      <Text style={{...styles.routeName, color: dashboardColors.textPrimary}}>{route.name}</Text>
                      <View style={styles.routeDetails}>
                        <View style={styles.routeDetailItem}>
                          <MaterialCommunityIcons name="clock" size={14} color={dashboardColors.textMuted} />
                          <Text style={{...styles.routeDetailText, color: dashboardColors.textSecondary}}>~{route.avgDuration} min</Text>
                        </View>
                        <View style={styles.routeDetailItem}>
                          <MaterialCommunityIcons name="currency-usd" size={14} color={dashboardColors.textMuted} />
                          <Text style={{...styles.routeDetailText, color: dashboardColors.textSecondary}}>${route.price?.toFixed(2) || '0.00'}</Text>
                        </View>
                      </View>
                    </View>
                    {selectedRoute === route.id && (
                      <MaterialCommunityIcons name="check-circle" size={24} color={colors.success[500]} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>
          </View>

          {/* Travel Details */}
          <View style={styles.section}>
            <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              <View style={styles.cardTitleRow}>
                <MaterialCommunityIcons name="calendar" size={24} color={dashboardColors.primary} />
                <Text style={{...styles.cardTitle, color: dashboardColors.textPrimary}}>Travel Details</Text>
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={{...styles.label, color: dashboardColors.textSecondary}}>Date</Text>
                <View style={{...styles.inputContainer, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder}}>
                  <Feather name="calendar" size={20} color={dashboardColors.textSecondary} />
                  <TextInput
                    style={{...styles.input, color: dashboardColors.textPrimary}}
                    value={selectedDate}
                    onChangeText={setSelectedDate}
                    placeholder="Select date"
                    placeholderTextColor={dashboardColors.textMuted}
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={{...styles.label, color: dashboardColors.textSecondary}}>Number of Passengers</Text>
                <View style={{...styles.passengerCounter, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder}}>
                  <TouchableOpacity
                    onPress={() => setPassengerCount(Math.max(1, passengerCount - 1))}
                    style={styles.counterButton}
                  >
                    <Feather name="minus" size={20} color={dashboardColors.textPrimary} />
                  </TouchableOpacity>
                  <Text style={{...styles.counterValue, color: dashboardColors.textPrimary}}>{passengerCount}</Text>
                  <TouchableOpacity
                    onPress={() => setPassengerCount(Math.min(10, passengerCount + 1))}
                    style={styles.counterButton}
                  >
                    <Feather name="plus" size={20} color={dashboardColors.textPrimary} />
                  </TouchableOpacity>
                </View>
              </View>
            </GlassCard>
          </View>

          {/* Passenger Details */}
          <View style={styles.section}>
            <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              <View style={styles.cardTitleRow}>
                <MaterialCommunityIcons name="account-multiple" size={24} color={dashboardColors.primary} />
                <Text style={{...styles.cardTitle, color: dashboardColors.textPrimary}}>Passenger Details</Text>
              </View>
              
              {Array.from({ length: passengerCount }).map((_, index) => (
                <View key={index} style={styles.passengerInputContainer}>
                  <Text style={{...styles.label, color: dashboardColors.textSecondary, marginTop: spacing.md}}>Passenger {index + 1}</Text>
                  <View style={styles.passengerInputsRow}>
                    <View style={{...styles.inputContainer, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder, flex: 2, marginRight: spacing.md}}>
                      <Feather name="user" size={20} color={dashboardColors.textSecondary} />
                      <TextInput
                        style={{...styles.input, color: dashboardColors.textPrimary}}
                        value={passengerDetails[index]?.name || ''}
                        onChangeText={(text) => {
                          const newDetails = [...passengerDetails];
                          if (newDetails[index]) {
                            newDetails[index].name = text;
                          } else {
                            newDetails[index] = { name: text, age: 0 };
                          }
                          setPassengerDetails(newDetails);
                        }}
                        placeholder="Name"
                        placeholderTextColor={dashboardColors.textMuted}
                      />
                    </View>
                    <View style={{...styles.inputContainer, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder, flex: 1}}>
                      <Feather name="calendar" size={20} color={dashboardColors.textSecondary} />
                      <TextInput
                        style={{...styles.input, color: dashboardColors.textPrimary}}
                        value={passengerDetails[index]?.age ? passengerDetails[index].age.toString() : ''}
                        onChangeText={(text) => {
                          const newDetails = [...passengerDetails];
                          if (newDetails[index]) {
                            newDetails[index].age = parseInt(text) || 0;
                          } else {
                            newDetails[index] = { name: '', age: parseInt(text) || 0 };
                          }
                          setPassengerDetails(newDetails);
                        }}
                        placeholder="Age"
                        placeholderTextColor={dashboardColors.textMuted}
                        keyboardType="numeric"
                      />
                    </View>
                  </View>
                </View>
              ))}
            </GlassCard>
          </View>

          {/* Summary */}
          {selectedRoute && (
            <View style={styles.section}>
              <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
                <View style={styles.cardTitleRow}>
                  <MaterialCommunityIcons name="receipt" size={24} color={dashboardColors.primary} />
                  <Text style={{...styles.cardTitle, color: dashboardColors.textPrimary}}>Booking Summary</Text>
                </View>
                <View style={{...styles.summaryRow, borderBottomColor: dashboardColors.cardBorder}}>
                  <Text style={{...styles.summaryLabel, color: dashboardColors.textSecondary}}>Route:</Text>
                  <Text style={{...styles.summaryValue, color: dashboardColors.textPrimary}}>{routes.find(r => r.id === selectedRoute)?.name}</Text>
                </View>
                <View style={{...styles.summaryRow, borderBottomColor: dashboardColors.cardBorder}}>
                  <Text style={{...styles.summaryLabel, color: dashboardColors.textSecondary}}>Passengers:</Text>
                  <Text style={{...styles.summaryValue, color: dashboardColors.textPrimary}}>{passengerCount}</Text>
                </View>
                <View style={{...styles.summaryRow, borderBottomColor: dashboardColors.cardBorder}}>
                  <Text style={{...styles.summaryLabel, color: dashboardColors.textSecondary}}>Date:</Text>
                  <Text style={{...styles.summaryValue, color: dashboardColors.textPrimary}}>{selectedDate}</Text>
                </View>
                <View style={{...styles.summaryRow, ...styles.summaryTotal, borderTopColor: dashboardColors.cardBorder}}>
                  <Text style={{...styles.summaryTotalLabel, color: dashboardColors.textPrimary}}>Total:</Text>
                  <Text style={{...styles.summaryTotalValue, color: dashboardColors.primary}}>${selectedRoute ? ((routes.find(r => r.id === selectedRoute)?.price || 0) * passengerCount).toFixed(2) : '0.00'}</Text>
                </View>
              </GlassCard>
            </View>
          )}

          {/* Book Button */}
          <View style={styles.section}>
            <PremiumButton
              variant="hero"
              size="lg"
              onPress={handleBookTicket}
              disabled={!selectedRoute}
              style={styles.bookButton}
            >
              <MaterialCommunityIcons name="ticket" size={24} color="#fff" />
              <Text style={{...styles.bookButtonText, color: '#fff'}}>Book Ticket</Text>
            </PremiumButton>
          </View>
        </ScrollView>
      )}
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
  card: {
    width: '100%',
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  routesList: {
    gap: spacing.md,
  },
  routeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    gap: spacing.md,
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
  },
  routeInfo: {
    flex: 1,
  },
  routeName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  routeDetails: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  routeDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  routeDetailText: {
    fontSize: fontSize.sm,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm2,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: fontSize.base,
  },
  passengerCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  counterButton: {
    padding: spacing.xs,
  },
  counterValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    minWidth: 40,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  summaryLabel: {
    fontSize: fontSize.base,
  },
  summaryValue: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
  },
  summaryTotal: {
    borderBottomWidth: 0,
    marginTop: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 2,
  },
  summaryTotalLabel: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  summaryTotalValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  bookButton: {
    width: '100%',
    minHeight: 56,
  },
  bookButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text.primary,
  },
  passengerInputContainer: {
    marginBottom: spacing.md,
  },
  passengerInputsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});

