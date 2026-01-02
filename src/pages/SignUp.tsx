import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, ActivityIndicator, Modal, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  Feather,
} from '@expo/vector-icons';
import { useAuthStore, UserRole } from '@/store/authStore';
import { GlassCard } from '@/components/ui/GlassCard';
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

export default function SignUp() {
  const navigation = useNavigation();
  const { signup } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<UserRole>('passenger');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showRolePicker, setShowRolePicker] = useState(false);

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    setShowRolePicker(false);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSignUp = async () => {
    // Validation
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (!password) {
      Alert.alert('Error', 'Please enter a password');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const success = await signup(name, email, password, selectedRole);
      if (success) {
        // Get the actual user role from the auth store after successful signup
        const { user } = useAuthStore.getState();
        if (user) {
          Alert.alert('Success', `Account created successfully! Welcome ${name}`, [
            {
              text: 'OK',
              onPress: () => {
                // Redirect based on actual user role from authentication
                const roleRoutes: Record<UserRole, string> = {
                  passenger: 'Passenger',
                  driver: 'Driver',
                  conductor: 'Conductor',
                  depot: 'Depot',
                  authority: 'Authority',
                };
                
                navigation.navigate(roleRoutes[user.role] as never);
              }
            }
          ]);
        }
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Sign up failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRoleConfig = roleConfig[selectedRole];
  const RoleIcon = selectedRoleConfig.iconLib;

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-left" size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Sign up to get started</Text>
          </View>
        </View>

        {/* Role Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>Select Your Role</Text>
          <TouchableOpacity
            style={[styles.roleSelector, { borderColor: selectedRoleConfig.color }]}
            onPress={() => setShowRolePicker(true)}
          >
            <View style={[styles.roleIconContainer, { backgroundColor: `${selectedRoleConfig.color}20` }]}>
              <RoleIcon 
                name={selectedRoleConfig.icon as keyof typeof MaterialCommunityIcons.glyphMap} 
                size={24} 
                color={selectedRoleConfig.color} 
              />
            </View>
            <View style={styles.roleInfo}>
              <Text style={styles.roleTitle}>{selectedRoleConfig.title}</Text>
              <Text style={styles.roleDescription}>{selectedRoleConfig.description}</Text>
            </View>
            <Feather name="chevron-down" size={20} color={colors.text.secondary} />
          </TouchableOpacity>
        </View>

        {/* Name Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="account" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor={colors.text.muted}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>
        </View>

        {/* Email Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="email" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.input}
              placeholder={selectedRole === 'passenger' ? 'Enter your email' : 'Enter admin-provided email'}
              placeholderTextColor={colors.text.muted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          {selectedRole !== 'passenger' && (
            <Text style={styles.helperText}>
              <Feather name="info" size={14} color={colors.warning[500]} /> 
              {' '}Use the email provided by the main admin
            </Text>
          )}
        </View>

        {/* Password Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="lock" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.input}
              placeholder="Enter password (min 6 characters)"
              placeholderTextColor={colors.text.muted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <Feather name="eye-off" size={20} color={colors.text.secondary} />
              ) : (
                <Feather name="eye" size={20} color={colors.text.secondary} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="lock-check" size={20} color={colors.text.secondary} />
            <TextInput
              style={styles.input}
              placeholder="Confirm your password"
              placeholderTextColor={colors.text.muted}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeButton}
            >
              {showConfirmPassword ? (
                <Feather name="eye-off" size={20} color={colors.text.secondary} />
              ) : (
                <Feather name="eye" size={20} color={colors.text.secondary} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Up Button */}
        <TouchableOpacity
          style={[styles.signUpButton, isLoading && styles.signUpButtonDisabled]}
          onPress={handleSignUp}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.signUpButtonText}>Create Account</Text>
              <Feather name="arrow-right" size={20} color="#fff" />
            </>
          )}
        </TouchableOpacity>

        {/* Login Link */}
        <View style={styles.loginLink}>
          <Text style={styles.loginLinkText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.loginLinkButton}>Sign In</Text>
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
                return (
                  <TouchableOpacity
                    key={role}
                    style={[
                      styles.roleCard,
                      selectedRole === role && { backgroundColor: `${config.color}20` }
                    ]}
                    onPress={() => handleRoleChange(role)}
                  >
                    <View style={[styles.roleCardIcon, { backgroundColor: `${config.color}20` }]}>
                      <RoleIcon 
                        name={config.icon as keyof typeof MaterialCommunityIcons.glyphMap} 
                        size={28} 
                        color={config.color} 
                      />
                    </View>
                    <View style={styles.roleCardInfo}>
                      <Text style={styles.roleCardTitle}>{config.title}</Text>
                      <Text style={styles.roleCardDescription}>{config.description}</Text>
                    </View>
                    {selectedRole === role && (
                      <MaterialCommunityIcons name="check-circle" size={24} color={config.color} />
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
    backgroundColor: colors.background.primary,
  },
  contentContainer: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: spacing['2xl'],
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
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.text.secondary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: fontSize.sm2,
    fontWeight: fontWeight.medium,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  roleSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    backgroundColor: colors.background.secondary,
    gap: spacing.md,
  },
  roleIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  roleDescription: {
    fontSize: fontSize.sm,
    color: colors.text.secondary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.input.background,
    borderColor: colors.input.border,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    height: 48,
    color: colors.text.primary,
    fontSize: fontSize.base,
  },
  eyeButton: {
    padding: spacing.xs,
  },
  helperText: {
    fontSize: fontSize.xs,
    color: colors.warning[500],
    marginTop: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary[500],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  signUpButtonDisabled: {
    opacity: 0.6,
  },
  signUpButtonText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: '#fff',
  },
  loginLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  loginLinkText: {
    fontSize: fontSize.base,
    color: colors.text.secondary,
  },
  loginLinkButton: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.primary[500],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    padding: spacing.lg,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.text.primary,
  },
  rolesList: {
    maxHeight: 400,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background.secondary,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  roleCardIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleCardInfo: {
    flex: 1,
  },
  roleCardTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  roleCardDescription: {
    fontSize: fontSize.sm,
    color: colors.text.secondary,
  },
});

