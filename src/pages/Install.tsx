import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  Feather,
  Ionicons,
} from '@expo/vector-icons';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import Constants from 'expo-constants';

export default function Install() {
  const navigation = useNavigation();
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(Platform.OS === 'ios');
  const [isAndroid, setIsAndroid] = useState(Platform.OS === 'android');

  useEffect(() => {
    // In Expo, the app is already "installed" when running
    // Check if running in Expo Go vs standalone
    if (Constants.appOwnership !== 'expo') {
      setIsInstalled(true);
    }
  }, []);

  const handleInstall = async () => {
    // In React Native/Expo, installation is handled through app stores
    // This is just a placeholder
    console.log('Installation would be handled through app stores');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          // @ts-ignore
          navigation.navigate('Index');
        }}
      >
        <Feather name="arrow-left" size={16} color="#9ca3af" />
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <MaterialCommunityIcons name="bus" size={40} color="#fff" />
        </View>
        <Text style={styles.title}>Install SmartTransit</Text>
        <Text style={styles.subtitle}>
          Add to your home screen for the best experience
        </Text>
      </View>

      {/* Install Card */}
      <View style={styles.cardContainer}>
        {isInstalled ? (
          <View style={styles.installedContent}>
            <View style={styles.checkIconContainer}>
              <Feather name="check" size={32} color="#fff" />
            </View>
            <Text style={styles.installedTitle}>Already Installed!</Text>
            <Text style={styles.installedText}>
              SmartTransit is ready on your device
            </Text>
            <TouchableOpacity 
              style={styles.openButton}
              onPress={() => {
                // @ts-ignore
                navigation.navigate('Index');
              }}
            >
              <Text style={styles.openButtonText}>Open App</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.installContent}>
            <View style={styles.phoneIconContainer}>
              <MaterialCommunityIcons name="cellphone" size={32} color="#fff" />
            </View>
            <Text style={styles.installTitle}>Install on Your Device</Text>
            <Text style={styles.installText}>Works like a native app</Text>

            {isIOS ? (
              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>iPhone / iPad Instructions:</Text>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>1</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Tap the <MaterialCommunityIcons name="share-variant" size={16} color="#22d3ee" /> Share button in Safari
                  </Text>
                </View>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>2</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Scroll down and tap "Add to Home Screen"
                  </Text>
                </View>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>3</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Tap <Feather name="plus" size={16} color="#22d3ee" /> Add to confirm
                  </Text>
                </View>
              </View>
            ) : isAndroid ? (
              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>Android Instructions:</Text>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>1</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Tap the menu button (⋮) in Chrome
                  </Text>
                </View>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>2</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Tap "Add to Home screen" or "Install app"
                  </Text>
                </View>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>3</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Tap "Add" to confirm installation
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>Desktop Instructions:</Text>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>1</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Look for the install icon in your browser's address bar
                  </Text>
                </View>
                <View style={styles.instructionItem}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>2</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    Click "Install" when prompted
                  </Text>
                </View>
              </View>
            )}
          </View>
        )}
      </View>

      {/* Benefits */}
      <View style={styles.benefitsContainer}>
        {[
          { icon: '⚡', label: 'Fast' },
          { icon: '📴', label: 'Offline' },
          { icon: '🔔', label: 'Alerts' },
        ].map((benefit, i) => (
          <View key={i} style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>{benefit.icon}</Text>
            <Text style={styles.benefitLabel}>{benefit.label}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  backButtonText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#06b6d4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
  },
  cardContainer: {
    width: '100%',
    maxWidth: 500,
    marginBottom: 24,
  },
  installedContent: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  checkIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  installedTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  installedText: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 24,
    textAlign: 'center',
  },
  openButton: {
    backgroundColor: '#14b8a6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  openButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  installContent: {
    gap: 24,
  },
  phoneIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#06b6d4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    alignSelf: 'center',
  },
  installTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 4,
    textAlign: 'center',
  },
  installText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 24,
  },
  instructionsContainer: {
    gap: 16,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 8,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  instructionNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(6, 182, 212, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  instructionNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#22d3ee',
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#d1d5db',
    paddingTop: 4,
  },
  benefitsContainer: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    maxWidth: 500,
  },
  benefitItem: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  benefitIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  benefitLabel: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
