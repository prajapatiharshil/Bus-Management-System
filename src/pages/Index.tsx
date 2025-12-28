import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { colors, spacing, borderRadius, fontSize, fontWeight } from '@/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Index page specific colors (different from app theme)
const indexColors = {
  primary: '#0ea5e9', // Sky blue
  secondary: '#06b6d4', // Cyan
  accent: '#14b8a6', // Teal
  background: '#0f172a', // Dark navy
  backgroundSecondary: '#1e293b', // Slate
  textPrimary: '#ffffff',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  card: 'rgba(255, 255, 255, 0.05)',
  border: 'rgba(255, 255, 255, 0.1)',
};

const Index = () => {
  const navigation = useNavigation();

  const handleLogin = () => {
    navigation.navigate('Login' as never);
  };

  const keyFeatures = [
    {
      icon: 'map-marker',
      title: 'Real-time Tracking',
      description: 'Track buses in real-time with live GPS updates',
      color: indexColors.primary,
    },
    {
      icon: 'ticket',
      title: 'Digital Tickets',
      description: 'Book and manage tickets digitally',
      color: indexColors.accent,
    },
    {
      icon: 'chart-line',
      title: 'Analytics Dashboard',
      description: 'Comprehensive reports and insights',
      color: indexColors.secondary,
    },
    {
      icon: 'shield-check',
      title: 'Secure System',
      description: 'Safe and reliable platform',
      color: '#f59e0b',
    },
    {
      icon: 'bell',
      title: 'Smart Notifications',
      description: 'Get alerts for delays and updates',
      color: '#8b5cf6',
    },
    {
      icon: 'account-group',
      title: 'Multi-role Access',
      description: 'Designed for all stakeholders',
      color: '#ef4444',
    },
  ];

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: indexColors.background }]} 
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <View style={[styles.logoContainer, { backgroundColor: `${indexColors.primary}20` }]}>
          <MaterialCommunityIcons name="bus" size={56} color={indexColors.primary} />
        </View>
        <Text style={[styles.title, { color: indexColors.textPrimary }]}>City Transit Authority</Text>
        <Text style={[styles.subtitle, { color: indexColors.textSecondary }]}>
          Smart Public Transportation Management System
        </Text>
      </View>

      {/* Key Features - Grid Layout */}
      <View style={styles.featuresSection}>
        <View style={styles.sectionHeader}>
          <MaterialCommunityIcons name="star-circle" size={28} color={indexColors.accent} />
          <Text style={[styles.sectionTitle, { color: indexColors.textPrimary }]}>Key Features</Text>
        </View>
        <View style={styles.featuresGrid}>
          {keyFeatures.map((feature, index) => (
            <View key={index} style={[styles.featureCard, { backgroundColor: indexColors.card, borderColor: indexColors.border }]}>
              <View style={[styles.featureIconContainer, { backgroundColor: `${feature.color}20` }]}>
                <MaterialCommunityIcons name={feature.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={36} color={feature.color} />
              </View>
              <Text style={[styles.featureTitle, { color: indexColors.textPrimary }]}>{feature.title}</Text>
              <Text style={[styles.featureDescription, { color: indexColors.textMuted }]}>{feature.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* About Section */}
      <GlassCard 
        variant="light" 
        padding="lg" 
        style={{
          marginBottom: spacing.lg,
          borderWidth: 1,
          backgroundColor: indexColors.card,
          borderColor: indexColors.border,
        }}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="information" size={24} color={indexColors.primary} />
            <Text style={[styles.sectionTitle, { color: indexColors.textPrimary }]}>About the Application</Text>
          </View>
          <Text style={[styles.description, { color: indexColors.textSecondary }]}>
            City Transit Authority is a comprehensive public transportation management system designed to 
            streamline bus operations, enhance passenger experience, and provide real-time tracking capabilities. 
            Our platform connects passengers, drivers, conductors, depot managers, and transport authorities 
            in one unified ecosystem.
          </Text>
        </View>
      </GlassCard>

      {/* How to Use Section */}
      <GlassCard 
        variant="light" 
        padding="lg" 
        style={{
          marginBottom: spacing.lg,
          borderWidth: 1,
          backgroundColor: indexColors.card,
          borderColor: indexColors.border,
        }}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="book-open-variant" size={24} color={indexColors.accent} />
            <Text style={[styles.sectionTitle, { color: indexColors.textPrimary }]}>How to Use</Text>
          </View>
          <View style={styles.stepsList}>
            <View style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: indexColors.primary }]}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, { color: indexColors.textPrimary }]}>Select Your Role</Text>
                <Text style={[styles.stepDescription, { color: indexColors.textSecondary }]}>
                  Choose your role: Passenger, Driver, Conductor, Depot Manager, or Transport Authority
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: indexColors.accent }]}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, { color: indexColors.textPrimary }]}>Login to Your Dashboard</Text>
                <Text style={[styles.stepDescription, { color: indexColors.textSecondary }]}>
                  Enter your credentials to access your personalized dashboard with role-specific features
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={[styles.stepNumber, { backgroundColor: indexColors.secondary }]}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={[styles.stepTitle, { color: indexColors.textPrimary }]}>Access Features</Text>
                <Text style={[styles.stepDescription, { color: indexColors.textSecondary }]}>
                  Use the dashboard to track buses, manage routes, issue tickets, or monitor operations 
                  depending on your role
                </Text>
              </View>
            </View>
          </View>
        </View>
      </GlassCard>

      {/* How to Help Section */}
      <GlassCard 
        variant="light" 
        padding="lg" 
        style={{
          marginBottom: spacing.lg,
          borderWidth: 1,
          backgroundColor: indexColors.card,
          borderColor: indexColors.border,
        }}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="help-circle" size={24} color="#f59e0b" />
            <Text style={[styles.sectionTitle, { color: indexColors.textPrimary }]}>How to Help</Text>
          </View>
          <View style={styles.helpList}>
            {[
              'Report any issues or delays you encounter during your journey',
              'Provide feedback to help us improve the service quality',
              'Follow safety guidelines and respect other passengers',
              'Contact support if you need assistance with the application',
            ].map((text, index) => (
              <View key={index} style={styles.helpItem}>
                <Feather name="check-circle" size={20} color={indexColors.accent} />
                <Text style={[styles.helpText, { color: indexColors.textSecondary }]}>{text}</Text>
              </View>
            ))}
          </View>
        </View>
      </GlassCard>

      {/* Login Button */}
      <View style={styles.loginSection}>
        <PremiumButton
          variant="hero"
          size="lg"
          onPress={handleLogin}
          style={styles.loginButton}
        >
          <MaterialCommunityIcons name="login" size={24} color="#fff" />
          <Text style={styles.loginButtonText}>Get Started - Login</Text>
          <Feather name="arrow-right" size={24} color="#fff" />
        </PremiumButton>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: borderRadius['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSize.lg,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  featuresSection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  featureCard: {
    width: (SCREEN_WIDTH - spacing.lg * 2 - spacing.md) / 2,
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    gap: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  featureIconContainer: {
    width: 72,
    height: 72,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  featureTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: fontSize.sm,
    lineHeight: 20,
    textAlign: 'center',
  },
  card: {
    marginBottom: spacing.lg,
    borderWidth: 1,
  },
  section: {
    gap: spacing.md,
  },
  description: {
    fontSize: fontSize.base,
    lineHeight: 24,
  },
  stepsList: {
    gap: spacing.lg,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: '#fff',
  },
  stepContent: {
    flex: 1,
    gap: spacing.xs,
  },
  stepTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  stepDescription: {
    fontSize: fontSize.sm2,
    lineHeight: 20,
  },
  helpList: {
    gap: spacing.md,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  helpText: {
    flex: 1,
    fontSize: fontSize.base,
    lineHeight: 22,
  },
  loginSection: {
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  loginButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: indexColors.primary,
  },
  loginButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: '#fff',
  },
});

export default Index;
