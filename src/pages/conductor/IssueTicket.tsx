import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  primary: '#06b6d4',
};

export default function IssueTicket() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { buses, routes } = useBusStore();
  const assignedBus = buses[0];
  const assignedRoute = assignedBus ? routes.find(r => r.name === assignedBus.routeName) || routes[0] : routes[0];
  const [fromStop, setFromStop] = useState(assignedRoute.stops[0]?.id || '');
  const [toStop, setToStop] = useState(assignedRoute.stops[1]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const handleIssueTicket = () => {
    if (!fromStop || !toStop) {
      Alert.alert('Error', 'Please select from and to stops');
      return;
    }
    Alert.alert('Success', 'Ticket issued successfully!', [
      { text: 'OK', onPress: () => navigation.dispatch(CommonActions.navigate({ name: 'Conductor' })) }
    ]);
  };

  const paymentMethods = [
    { id: 'cash', icon: 'cash', label: 'Cash', color: colors.success[500] },
    { id: 'card', icon: 'credit-card', label: 'Card', color: colors.role.depot },
    { id: 'app', icon: 'cellphone', label: 'App', color: colors.info[500] },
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
            onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Conductor' }))}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={dashboardColors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Issue Ticket</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIconContainer, { backgroundColor: `${colors.info[500]}20` }]}>
              <MaterialCommunityIcons name="ticket" size={22} color={colors.info[500]} />
            </View>
            <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>New Ticket</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.formLabel, { color: dashboardColors.textSecondary }]}>From Stop</Text>
            <View style={styles.stopsList}>
              {assignedRoute.stops.map((stop) => (
                <TouchableOpacity
                  key={stop.id}
                  style={[
                    styles.stopOption,
                    { 
                      backgroundColor: fromStop === stop.id ? `${colors.info[500]}20` : dashboardColors.card,
                      borderColor: fromStop === stop.id ? colors.info[500] : dashboardColors.cardBorder
                    }
                  ]}
                  onPress={() => setFromStop(stop.id)}
                >
                  <Text style={[styles.stopOptionText, { color: dashboardColors.textPrimary }]}>{stop.name}</Text>
                  {fromStop === stop.id && (
                    <MaterialCommunityIcons name="check-circle" size={20} color={colors.info[500]} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.formLabel, { color: dashboardColors.textSecondary }]}>To Stop</Text>
            <View style={styles.stopsList}>
              {assignedRoute.stops.filter(s => s.id !== fromStop).map((stop) => (
                <TouchableOpacity
                  key={stop.id}
                  style={[
                    styles.stopOption,
                    { 
                      backgroundColor: toStop === stop.id ? `${colors.info[500]}20` : dashboardColors.card,
                      borderColor: toStop === stop.id ? colors.info[500] : dashboardColors.cardBorder
                    }
                  ]}
                  onPress={() => setToStop(stop.id)}
                >
                  <Text style={[styles.stopOptionText, { color: dashboardColors.textPrimary }]}>{stop.name}</Text>
                  {toStop === stop.id && (
                    <MaterialCommunityIcons name="check-circle" size={20} color={colors.info[500]} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={[styles.formLabel, { color: dashboardColors.textSecondary }]}>Payment Method</Text>
            <View style={styles.paymentMethods}>
              {paymentMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  style={[
                    styles.paymentMethodButton,
                    { 
                      backgroundColor: paymentMethod === method.id ? `${method.color}20` : dashboardColors.card,
                      borderColor: paymentMethod === method.id ? method.color : dashboardColors.cardBorder
                    }
                  ]}
                  onPress={() => setPaymentMethod(method.id)}
                >
                  <MaterialCommunityIcons name={method.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={20} color={method.color} />
                  <Text style={[styles.paymentMethodLabel, { color: dashboardColors.textPrimary }]}>{method.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={[styles.fareBox, { backgroundColor: `${colors.success[500]}10`, borderColor: `${colors.success[500]}30` }]}>
            <Text style={[styles.fareLabel, { color: dashboardColors.textSecondary }]}>Total Fare</Text>
            <Text style={[styles.fareValue, { color: colors.success[500] }]}>$2.50</Text>
          </View>

          <TouchableOpacity
            style={[styles.issueButton, { backgroundColor: dashboardColors.primary }]}
            onPress={handleIssueTicket}
          >
            <MaterialCommunityIcons name="check-circle" size={20} color="#fff" />
            <Text style={[styles.issueButtonText, { color: '#fff' }]}>Issue Ticket</Text>
          </TouchableOpacity>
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
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  cardIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  stopsList: {
    gap: spacing.sm,
  },
  stopOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
  },
  stopOptionText: {
    fontSize: fontSize.base,
  },
  paymentMethods: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  paymentMethodButton: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  paymentMethodLabel: {
    fontSize: fontSize.xs,
  },
  fareBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    marginBottom: spacing.lg,
  },
  fareLabel: {
    fontSize: fontSize.base,
  },
  fareValue: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  issueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  issueButtonText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
});

