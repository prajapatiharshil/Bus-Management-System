import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { GlassCard } from './GlassCard';
// import { QRCode } from 'react-native-qrcode-svg'; // Uncomment after installing react-native-qrcode-svg
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

interface PassengerDetail {
  name: string;
  age: number;
}

interface TicketDetailsWithQRProps {
  ticketId: string;
  routeName: string;
  busNumber: string;
  boardingPoint: string;
  droppingPoint: string;
  journeyDate: string;
  journeyTime: string;
  seatNumbers: number[];
  passengers: PassengerDetail[];
  fare: number;
  status: string;
  bookedAt: Date;
  onClose?: () => void;
}

export default function TicketDetailsWithQR({
  ticketId,
  routeName,
  busNumber,
  boardingPoint,
  droppingPoint,
  journeyDate,
  journeyTime,
  seatNumbers,
  passengers,
  fare,
  status,
  bookedAt,
  onClose
}: TicketDetailsWithQRProps) {
  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  // Format ticket status for display
  const getStatusDisplay = () => {
    switch (status) {
      case 'booked':
        return { text: 'Booked', color: colors.warning[500] };
      case 'active':
        return { text: 'Active', color: colors.success[500] };
      case 'completed':
        return { text: 'Completed', color: colors.info[500] };
      case 'cancelled':
        return { text: 'Cancelled', color: colors.error[500] };
      default:
        return { text: status, color: colors.text.muted };
    }
  };

  const statusDisplay = getStatusDisplay();

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <GlassCard variant="light" padding="lg" style={styles.ticketCard}>
        {/* Ticket Header with Close Button */}
        <View style={styles.headerRow}>
          <View style={styles.header}>
            <MaterialCommunityIcons name="ticket" size={32} color={colors.primary[500]} />
            <Text style={styles.title}>Ticket Details</Text>
            <View style={{...styles.statusBadge, backgroundColor: `${statusDisplay.color}20` }}>
              <Text style={{...styles.statusText, color: statusDisplay.color}}>{statusDisplay.text}</Text>
            </View>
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

          <View style={styles.detailRow}>
            <Feather name="calendar" size={20} color={colors.primary[500]} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Booked At</Text>
              <Text style={styles.detailValue}>
                {bookedAt ? new Date(bookedAt).toLocaleString() : 'N/A'}
              </Text>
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

        {/* QR Code Placeholder */}
        <View style={styles.qrCodeContainer}>
          <View style={styles.qrCodePlaceholder}>
            <MaterialCommunityIcons name="qrcode" size={64} color={colors.text.muted} />
            <Text style={styles.qrCodeHint}>QR Code for ticket verification</Text>
          </View>
          <Text style={styles.qrCodeLabel}>Ticket ID: {ticketId}</Text>
        </View>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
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
  statusBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'center',
  },
  statusText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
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
  qrCodeContainer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  qrCodePlaceholder: {
    width: 200,
    height: 200,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  qrCodeHint: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  qrCodeLabel: {
    fontSize: fontSize.sm,
    color: colors.text.muted,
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