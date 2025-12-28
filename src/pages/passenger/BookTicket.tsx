import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { useBusStore } from '@/store/busStore';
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
  const { routes } = useBusStore();
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [passengerCount, setPassengerCount] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleBookTicket = () => {
    if (!selectedRoute) {
      console.log('Please select a route');
      return;
    }
    console.log('Booking ticket for:', selectedRoute, passengerCount, selectedDate);
    // Navigate to payment or confirmation
  };

  return (
    <DashboardLayout>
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
            <Text style={[styles.title, { color: dashboardColors.textPrimary }]}>Book Ticket</Text>
            <Text style={[styles.subtitle, { color: dashboardColors.textSecondary }]}>Select your route and travel details</Text>
          </View>
        </View>

        {/* Route Selection */}
        <View style={styles.section}>
          <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
            <View style={styles.cardTitleRow}>
              <MaterialCommunityIcons name="routes" size={24} color={dashboardColors.primary} />
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Select Route</Text>
            </View>
            <View style={styles.routesList}>
              {routes.map((route) => (
                <TouchableOpacity
                  key={route.id}
                  onPress={() => setSelectedRoute(route.id)}
                  style={[
                    styles.routeCard,
                    { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder },
                    selectedRoute === route.id && { borderColor: dashboardColors.primary, backgroundColor: `${dashboardColors.primary}20` }
                  ]}
                >
                  <View style={[styles.routeBadge, { backgroundColor: route.color }]}>
                    <Text style={[styles.routeNumber, { color: '#fff' }]}>{route.number}</Text>
                  </View>
                  <View style={styles.routeInfo}>
                    <Text style={[styles.routeName, { color: dashboardColors.textPrimary }]}>{route.name}</Text>
                    <View style={styles.routeDetails}>
                      <View style={styles.routeDetailItem}>
                        <MaterialCommunityIcons name="clock" size={14} color={dashboardColors.textMuted} />
                        <Text style={[styles.routeDetailText, { color: dashboardColors.textSecondary }]}>~{route.avgDuration} min</Text>
                      </View>
                      <View style={styles.routeDetailItem}>
                        <MaterialCommunityIcons name="currency-usd" size={14} color={dashboardColors.textMuted} />
                        <Text style={[styles.routeDetailText, { color: dashboardColors.textSecondary }]}>$2.50</Text>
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
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Travel Details</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: dashboardColors.textSecondary }]}>Date</Text>
              <View style={[styles.inputContainer, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
                <Feather name="calendar" size={20} color={dashboardColors.textSecondary} />
                <TextInput
                  style={[styles.input, { color: dashboardColors.textPrimary }]}
                  value={selectedDate}
                  onChangeText={setSelectedDate}
                  placeholder="Select date"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: dashboardColors.textSecondary }]}>Number of Passengers</Text>
              <View style={[styles.passengerCounter, { backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }]}>
                <TouchableOpacity
                  onPress={() => setPassengerCount(Math.max(1, passengerCount - 1))}
                  style={styles.counterButton}
                >
                  <Feather name="minus" size={20} color={dashboardColors.textPrimary} />
                </TouchableOpacity>
                <Text style={[styles.counterValue, { color: dashboardColors.textPrimary }]}>{passengerCount}</Text>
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

        {/* Summary */}
        {selectedRoute && (
          <View style={styles.section}>
            <GlassCard variant="light" padding="lg" style={{ ...styles.card, backgroundColor: dashboardColors.card, borderColor: dashboardColors.cardBorder }}>
              <View style={styles.cardTitleRow}>
                <MaterialCommunityIcons name="receipt" size={24} color={dashboardColors.primary} />
                <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Booking Summary</Text>
              </View>
              <View style={[styles.summaryRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                <Text style={[styles.summaryLabel, { color: dashboardColors.textSecondary }]}>Route:</Text>
                <Text style={[styles.summaryValue, { color: dashboardColors.textPrimary }]}>
                  {routes.find(r => r.id === selectedRoute)?.name}
                </Text>
              </View>
              <View style={[styles.summaryRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                <Text style={[styles.summaryLabel, { color: dashboardColors.textSecondary }]}>Passengers:</Text>
                <Text style={[styles.summaryValue, { color: dashboardColors.textPrimary }]}>{passengerCount}</Text>
              </View>
              <View style={[styles.summaryRow, { borderBottomColor: dashboardColors.cardBorder }]}>
                <Text style={[styles.summaryLabel, { color: dashboardColors.textSecondary }]}>Date:</Text>
                <Text style={[styles.summaryValue, { color: dashboardColors.textPrimary }]}>{selectedDate}</Text>
              </View>
              <View style={[styles.summaryRow, styles.summaryTotal, { borderTopColor: dashboardColors.cardBorder }]}>
                <Text style={[styles.summaryTotalLabel, { color: dashboardColors.textPrimary }]}>Total:</Text>
                <Text style={[styles.summaryTotalValue, { color: dashboardColors.primary }]}>
                  ${(2.50 * passengerCount).toFixed(2)}
                </Text>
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
            <Text style={[styles.bookButtonText, { color: '#fff' }]}>Book Ticket</Text>
          </PremiumButton>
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
});

