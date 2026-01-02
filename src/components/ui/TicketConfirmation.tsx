import React from 'react';
import { View, Text, ScrollView, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

interface PassengerDetail {
  name: string;
  age: number;
}

interface TicketConfirmationProps {
  routeName: string;
  busNumber: string;
  boardingPoint: string;
  droppingPoint: string;
  journeyDate: string;
  journeyTime: string;
  seatNumbers: number[];
  passengers: PassengerDetail[];
  fare: number;
  ticketId: string;
  onClose?: () => void;
}

export default function TicketConfirmation({
  routeName,
  busNumber,
  boardingPoint,
  droppingPoint,
  journeyDate,
  journeyTime,
  seatNumbers,
  passengers,
  fare,
  ticketId,
  onClose
}: TicketConfirmationProps) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  React.useEffect(() => {
    // Animate the ticket confirmation when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      })
    ]).start();
  }, []);

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <Animated.View 
      style={[
        styles.container, 
        { opacity: fadeAnim },
        { transform: [{ scale: scaleAnim }] }
      ]}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <GlassCard variant="light" padding="lg" style={styles.ticketCard}>
          {/* Ticket Header with Close Button */}
          <View style={styles.headerRow}>
            <View style={styles.header}>
              <MaterialCommunityIcons name="ticket-confirmation" size={32} color={colors.success[500]} />
              <Text style={styles.title}>Ticket Confirmed!</Text>
              <Text style={styles.subtitle}>Your journey is confirmed</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={handleClose}
            >
              <Feather name="x" size={24} color={colors.text.primary} />
            </TouchableOpacity>
          </View>

          {/* Ticket Details */}
          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Feather name="map-pin" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Route</Text>
                <Text style={styles.detailValue}>{routeName}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="bus" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Bus</Text>
                <Text style={styles.detailValue}>{busNumber}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Feather name="clock" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Journey Date & Time</Text>
                <Text style={styles.detailValue}>{journeyDate} at {journeyTime}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="map-marker-plus" size={20} color={colors.success[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Boarding Point</Text>
                <Text style={styles.detailValue}>{boardingPoint}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="map-marker" size={20} color={colors.error[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Dropping Point</Text>
                <Text style={styles.detailValue}>{droppingPoint}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="seat" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Seat Number(s)</Text>
                <Text style={styles.detailValue}>{seatNumbers.join(', ')}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Feather name="dollar-sign" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Total Fare</Text>
                <Text style={styles.detailValue}>${fare.toFixed(2)}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <MaterialCommunityIcons name="ticket" size={20} color={colors.primary[500]} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Ticket ID</Text>
                <Text style={styles.detailValue}>{ticketId}</Text>
              </View>
            </View>
          </View>

          {/* Passenger Details */}
          <View style={styles.passengerSection}>
            <Text style={styles.sectionTitle}>Passenger Details</Text>
            {passengers.map((passenger, index) => (
              <View key={index} style={styles.passengerDetail}>
                <Text style={styles.passengerName}>{passenger.name}</Text>
                <Text style={styles.passengerAge}>{passenger.age} years</Text>
              </View>
            ))}
          </View>

          {/* Ticket Barcode (Placeholder) */}
          <View style={styles.barcodeContainer}>
            <View style={styles.barcode}>
              <Text style={styles.barcodeText}>●●●●●●●●●●●●●●●●●●●●●●</Text>
            </View>
            <Text style={styles.barcodeLabel}>Scan for verification</Text>
          </View>
        </GlassCard>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  ticketCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.text.primary,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.text.secondary,
  },
  detailsContainer: {
    marginBottom: spacing.xl,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  detailTextContainer: {
    flex: 1,
    marginLeft: spacing.md,
  },
  detailLabel: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  detailValue: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.text.primary,
  },
  passengerSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  passengerDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  passengerName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.text.primary,
  },
  passengerAge: {
    fontSize: fontSize.base,
    color: colors.text.secondary,
  },
  barcodeContainer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  barcode: {
    backgroundColor: colors.text.primary,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
    width: '100%',
    alignItems: 'center',
  },
  barcodeText: {
    color: colors.text.muted,
    fontSize: fontSize.xl,
    letterSpacing: 4,
  },
  barcodeLabel: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  closeButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});