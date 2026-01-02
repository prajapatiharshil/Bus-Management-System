import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';
import { useAuthStore, UserRole } from '@/store/authStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const roleConfig: Record<UserRole, { 
  icon: string;
  iconLib: typeof MaterialCommunityIcons;
  title: string; 
  description: string;
  color: string;
}> = {
  passenger: { 
    icon: 'account',
    iconLib: MaterialCommunityIcons,
    title: 'Passenger', 
    description: 'Track buses & book tickets',
    color: '#06b6d4'
  },
  driver: { 
    icon: 'truck',
    iconLib: MaterialCommunityIcons,
    title: 'Driver', 
    description: 'Manage your routes & trips',
    color: '#10b981'
  },
  conductor: { 
    icon: 'account-group',
    iconLib: MaterialCommunityIcons,
    title: 'Conductor', 
    description: 'Issue tickets & manage passengers',
    color: '#f59e0b'
  },
  depot: { 
    icon: 'office-building',
    iconLib: MaterialCommunityIcons,
    title: 'Depot Manager', 
    description: 'Fleet & operations management',
    color: '#8b5cf6'
  },
  authority: { 
    icon: 'shield-check',
    iconLib: MaterialCommunityIcons,
    title: 'Transport Authority', 
    description: 'City-wide command center',
    color: '#fb7185'
  },
};

const roles: UserRole[] = ['passenger', 'driver', 'conductor', 'depot', 'authority'];

export default function Login() {
  const navigation = useNavigation();
  const { login } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<UserRole>('passenger');
  const [email, setEmail] = useState('passenger@demo.com');
  const [password, setPassword] = useState('demo123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showRolePicker, setShowRolePicker] = useState(false);

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    setEmail(`${role}@demo.com`);
    setPassword('demo123');
    setShowRolePicker(false);
  };

  const handleLogin = async () => {
    if (!selectedRole || !email || !password) {
      console.log('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        // Get the actual user role from the auth store after successful login
        const { user } = useAuthStore.getState();
        if (user) {
          console.log(`Welcome! Redirecting to ${roleConfig[user.role].title} Dashboard...`);
          
          // Redirect based on actual user role from authentication
          const roleRoutes: Record<UserRole, string> = {
            passenger: 'Passenger',
            driver: 'Driver',
            conductor: 'Conductor',
            depot: 'Depot',
            authority: 'Authority',
          };
          
          // Navigate immediately without timeout since state is already updated
          navigation.navigate(roleRoutes[user.role] as never);
        }
      }
    } catch (error) {
      console.log('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRoleConfig = roleConfig[selectedRole];
  const IconComponent = selectedRoleConfig.iconLib;

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <MaterialCommunityIcons name="bus" size={40} color="#fff" />
        </View>
        <Text style={styles.title}>SmartTransit Pro</Text>
        <Text style={styles.subtitle}>Intelligent Bus Management System</Text>
      </View>

      <View style={styles.formContainer}>
        {/* Role Selection Dropdown */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Select Role</Text>
          <TouchableOpacity
            style={styles.rolePickerButton}
            onPress={() => setShowRolePicker(true)}
          >
            <View style={styles.rolePickerContent}>
              <View style={[styles.roleIconContainer, { backgroundColor: `${selectedRoleConfig.color}20` }]}>
                <IconComponent name={selectedRoleConfig.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={24} color={selectedRoleConfig.color} />
              </View>
              <View style={styles.rolePickerText}>
                <Text style={styles.rolePickerTitle}>{selectedRoleConfig.title}</Text>
                <Text style={styles.rolePickerDescription}>{selectedRoleConfig.description}</Text>
              </View>
              <Feather name="chevron-down" size={20} color="#9ca3af" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor="#6b7280"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor="#6b7280"
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <Feather name="eye-off" size={20} color="#9ca3af" />
              ) : (
                <Feather name="eye" size={20} color="#9ca3af" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.loginButtonText}>Sign In</Text>
              <Feather name="arrow-right" size={20} color="#fff" />
            </>
          )}
        </TouchableOpacity>

        {/* Demo Note */}
        <View style={styles.demoNote}>
          <Feather name="info" size={16} color="#f59e0b" />
          <Text style={styles.demoNoteText}>Demo mode: Credentials are pre-filled based on selected role</Text>
        </View>

        {/* Sign Up Link */}
        <View style={styles.signUpLink}>
          <Text style={styles.signUpLinkText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp' as never)}>
            <Text style={styles.signUpLinkButton}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Role Picker Modal */}
      <Modal
        visible={showRolePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowRolePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Your Role</Text>
              <TouchableOpacity onPress={() => setShowRolePicker(false)}>
                <Feather name="x" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.rolesList} showsVerticalScrollIndicator={false}>
              {roles.map((role) => {
                const config = roleConfig[role];
                const RoleIcon = config.iconLib;
                const isSelected = role === selectedRole;
                return (
                  <TouchableOpacity
                    key={role}
                    style={[
                      styles.roleOption,
                      isSelected && { backgroundColor: `${config.color}20`, borderColor: config.color },
                    ]}
                    onPress={() => handleRoleChange(role)}
                  >
                    <View style={[styles.roleOptionIcon, { backgroundColor: `${config.color}20` }]}>
                      <RoleIcon name={config.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={24} color={config.color} />
                    </View>
                    <View style={styles.roleOptionText}>
                      <Text style={styles.roleOptionTitle}>{config.title}</Text>
                      <Text style={styles.roleOptionDescription}>{config.description}</Text>
                    </View>
                    {isSelected && (
                      <Feather name="check-circle" size={24} color={config.color} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  contentContainer: {
    padding: spacing.lg,
    paddingTop: 60,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.lg,
    backgroundColor: '#06b6d4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    color: '#fff',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: '#9ca3af',
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    gap: spacing.lg,
  },
  inputGroup: {
    gap: spacing.sm,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: '#d1d5db',
  },
  rolePickerButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  rolePickerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  roleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rolePickerText: {
    flex: 1,
  },
  rolePickerTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: '#fff',
    marginBottom: spacing.xs / 2,
  },
  rolePickerDescription: {
    fontSize: fontSize.sm,
    color: '#9ca3af',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    color: '#fff',
    fontSize: fontSize.base,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    paddingRight: 50,
    color: '#fff',
    fontSize: fontSize.base,
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: -10 }],
    padding: spacing.sm,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: '#14b8a6',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  demoNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    justifyContent: 'center',
    padding: spacing.sm,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: borderRadius.md,
  },
  demoNoteText: {
    fontSize: fontSize.sm,
    color: '#fbbf24',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1e293b',
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    padding: spacing.lg,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: '#fff',
  },
  rolesList: {
    maxHeight: 400,
  },
  roleOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: spacing.md,
  },
  roleOptionIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleOptionText: {
    flex: 1,
  },
  roleOptionTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: '#fff',
    marginBottom: spacing.xs / 2,
  },
  roleOptionDescription: {
    fontSize: fontSize.sm,
    color: '#9ca3af',
  },
  signUpLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  signUpLinkText: {
    fontSize: fontSize.base,
    color: colors.text.secondary,
  },
  signUpLinkButton: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.primary[500],
  },
});
