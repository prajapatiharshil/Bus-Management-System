import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useBusStore } from '@/store/busStore';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';
import { useEffect, useState } from 'react';

const dashboardColors = {
  background: '#0f172a',
  card: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
};



export default function Maintenance() {
  const navigation = useNavigation<NavigationProp<Record<string, object | undefined>>>();
  const { maintenanceReminders, buses, loadBusData, addMaintenanceReminder } = useBusStore();
  
  useEffect(() => {
    loadBusData();
  }, [loadBusData]);
  
  // State for add maintenance reminder modal
  const [showAddReminderModal, setShowAddReminderModal] = useState(false);
  const [showBusSelector, setShowBusSelector] = useState(false);
  const [selectedBusId, setSelectedBusId] = useState('');
  const [issue, setIssue] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  
  const handleAddReminder = async () => {
    if (!selectedBusId || !issue || !dueDate) {
      alert('Please fill in all required fields');
      return;
    }
    
    try {
      const selectedBus = buses.find(bus => bus.id === selectedBusId);
      if (!selectedBus) {
        alert('Selected bus not found');
        return;
      }
      
      await addMaintenanceReminder({
        busId: selectedBusId,
        busNumber: selectedBus.number,
        issue,
        priority,
        dueDate,
        status: 'pending',
        description
      });
      
      // Reset form
      setSelectedBusId('');
      setIssue('');
      setDescription('');
      setDueDate('');
      setPriority('medium');
      setShowAddReminderModal(false);
      
      alert('Maintenance reminder added successfully!');
    } catch (error) {
      console.error('Error adding maintenance reminder:', error);
      alert('Error adding maintenance reminder. Please try again.');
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
          <Text style={[styles.headerTitle, { color: dashboardColors.textPrimary }]}>Maintenance</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={[styles.card, { backgroundColor: dashboardColors.card }]}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={[styles.cardIconContainer, { backgroundColor: colors.warning[500] }]}>
                <MaterialCommunityIcons name="wrench" size={22} color="#fff" />
              </View>
              <Text style={[styles.cardTitle, { color: dashboardColors.textPrimary }]}>Maintenance Alerts</Text>
            </View>
            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddReminderModal(true)}>
              <Feather name="plus" size={16} color="#fff" />
              <Text style={[styles.addButtonText, { color: '#fff' }]} numberOfLines={1}>Add Reminder</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.alertsList}>
            {maintenanceReminders.map((reminder) => (
              <View
                key={reminder.id}
                style={[
                  styles.alertItem,
                  { 
                    backgroundColor: reminder.priority === 'high' 
                      ? `${colors.error[500]}10` 
                      : reminder.priority === 'medium'
                      ? `${colors.warning[500]}10`
                      : 'rgba(255, 255, 255, 0.05)',
                    borderColor: reminder.priority === 'high' 
                      ? `${colors.error[500]}30` 
                      : reminder.priority === 'medium'
                      ? `${colors.warning[500]}30`
                      : dashboardColors.cardBorder
                  }
                ]}
              >
                <View style={styles.alertContent}>
                  <View style={styles.alertLeft}>
                    <Text style={[styles.alertBus, { color: dashboardColors.textPrimary }]}>{reminder.busNumber}</Text>
                    <Text style={[styles.alertIssue, { color: dashboardColors.textSecondary }]}>{reminder.issue}</Text>
                  </View>
                  {reminder.priority === 'high' && (
                    <Feather name="alert-triangle" size={20} color={colors.error[500]} />
                  )}
                </View>
                <Text style={[
                  styles.alertDueDate,
                  { color: reminder.priority === 'high' ? colors.error[500] : dashboardColors.textMuted }
                ]}>
                  {reminder.dueDate}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      
      {/* Add Maintenance Reminder Modal */}
      <Modal
        visible={showAddReminderModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAddReminderModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Maintenance Reminder</Text>
            
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Bus *</Text>
                {buses.length === 0 ? (
                  <View style={[styles.busSelector, { borderColor: dashboardColors.cardBorder, justifyContent: 'center' }]}>  
                    <Text style={{ color: dashboardColors.textMuted }}>No buses available. Please add buses first.</Text>
                  </View>
                ) : (
                  <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    style={styles.busButtonsContainer}
                    contentContainerStyle={styles.busButtonsContent}
                  >
                    {buses.map((bus) => (
                      <TouchableOpacity
                        key={bus.id}
                        style={[
                          styles.busButton, 
                          selectedBusId === bus.id && styles.busButtonSelected,
                          { backgroundColor: bus.status === 'active' ? colors.success[500] : 
                            bus.status === 'maintenance' ? colors.warning[500] : 
                            bus.status === 'breakdown' ? colors.error[500] : colors.info[500] }
                        ]}
                        onPress={() => setSelectedBusId(bus.id)}
                      >
                        <Text style={styles.busButtonText}>
                          {bus.number}
                        </Text>
                        <Text style={styles.busButtonRoute} numberOfLines={1}>
                          {bus.routeName}
                        </Text>
                        <Text style={styles.busButtonStatus}>
                          {bus.status}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                )}
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Issue *</Text>
                <TextInput
                  style={styles.input}
                  value={issue}
                  onChangeText={setIssue}
                  placeholder="e.g., Oil Change, Brake Inspection"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Description</Text>
                <TextInput
                  style={styles.input}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Additional details about the issue"
                  placeholderTextColor={dashboardColors.textMuted}
                  multiline
                  numberOfLines={3}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Due Date *</Text>
                <TextInput
                  style={styles.input}
                  value={dueDate}
                  onChangeText={setDueDate}
                  placeholder="e.g., Tomorrow, 2025-12-31"
                  placeholderTextColor={dashboardColors.textMuted}
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Priority</Text>
                <View style={styles.prioritySelector}>
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <TouchableOpacity
                      key={p}
                      style={[
                        styles.priorityOption,
                        priority === p && styles.priorityOptionSelected,
                        { borderColor: dashboardColors.cardBorder }
                      ]}
                      onPress={() => setPriority(p)}
                    >
                      <Text
                        style={[
                          styles.priorityOptionText,
                          priority === p && styles.priorityOptionTextSelected
                        ]}
                      >
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
            
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSecondary]}
                onPress={() => {
                  setShowAddReminderModal(false);
                  setShowBusSelector(false);
                  // Reset form
                  setSelectedBusId('');
                  setIssue('');
                  setDescription('');
                  setDueDate('');
                  setPriority('medium');
                }}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextSecondary]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleAddReminder}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Add Reminder</Text>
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
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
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
  alertsList: {
    gap: spacing.md,
  },
  alertItem: {
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
  },
  alertContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  alertLeft: {
    flex: 1,
  },
  alertBus: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.xs,
  },
  alertIssue: {
    fontSize: fontSize.sm,
  },
  alertDueDate: {
    fontSize: fontSize.sm,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.success[500],
    flexShrink: 0,
  },
  addButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  
  // Modal styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.86)',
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
  busSelectorContainer: {
    borderWidth: 1,
    borderColor: dashboardColors.cardBorder,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  busSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  busDropdownContainer: {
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
  busDropdownList: {
    maxHeight: 160,
  },
  busOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: dashboardColors.cardBorder,
  },
  closeButton: {
    padding: spacing.md,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: dashboardColors.cardBorder,
  },
  prioritySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  priorityOption: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  priorityOptionSelected: {
    backgroundColor: colors.info[500],
    borderColor: colors.info[500],
  },
  priorityOptionText: {
    fontSize: fontSize.sm,
    color: dashboardColors.textPrimary,
  },
  priorityOptionTextSelected: {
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
  busButtonsContainer: {
    maxHeight: 120,
  },
  busButtonsContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  busButton: {
    minWidth: 100,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    alignItems: 'center',
  },
  busButtonSelected: {
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  busButtonText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: '#ffffff',
    textAlign: 'center',
  },
  busButtonRoute: {
    fontSize: fontSize.xs,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  busButtonStatus: {
    fontSize: fontSize.xs,
    color: '#ffffff',
    textAlign: 'center',
    marginTop: spacing.xs,
    opacity: 0.9,
  },
});

