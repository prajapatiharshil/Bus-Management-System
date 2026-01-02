import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { 
  MaterialCommunityIcons,
  FontAwesome5,
  Feather,
  Ionicons,
} from '@expo/vector-icons';
import { useAuthStore, UserRole } from '@/store/authStore';

interface NavItem {
  icon: string;
  iconLib: typeof MaterialCommunityIcons;
  label: string;
  screen: string;
}

const roleNavItems: Record<UserRole, NavItem[]> = {
  passenger: [
    { icon: 'home', iconLib: MaterialCommunityIcons, label: 'Dashboard', screen: 'Passenger' },
    { icon: 'map-marker', iconLib: MaterialCommunityIcons, label: 'Tracking', screen: 'TrackBus' },
    { icon: 'ticket', iconLib: MaterialCommunityIcons, label: 'Book Ticket', screen: 'BookTicket' },
    { icon: 'clock-outline', iconLib: MaterialCommunityIcons, label: 'My Tickets', screen: 'MyTickets' },
    { icon: 'cog', iconLib: MaterialCommunityIcons, label: 'More', screen: 'Passenger' },
  ],
  driver: [
    { icon: 'home', iconLib: MaterialCommunityIcons, label: 'Dashboard', screen: 'Driver' },
    { icon: 'navigation', iconLib: MaterialCommunityIcons, label: 'My Route', screen: 'MyRoute' },
    { icon: 'clock-outline', iconLib: MaterialCommunityIcons, label: 'Schedule', screen: 'Schedule' },
    { icon: 'alert', iconLib: MaterialCommunityIcons, label: 'Emergency', screen: 'Emergency' },
  ],
  conductor: [
    { icon: 'home', iconLib: MaterialCommunityIcons, label: 'Dashboard', screen: 'Conductor' },
    { icon: 'ticket', iconLib: MaterialCommunityIcons, label: 'Issue Ticket', screen: 'IssueTicket' },
    { icon: 'account-group', iconLib: MaterialCommunityIcons, label: 'Passengers', screen: 'Passengers' },
    { icon: 'wallet', iconLib: MaterialCommunityIcons, label: 'Revenue', screen: 'Revenue' },
    { icon: 'check-circle', iconLib: MaterialCommunityIcons, label: 'Verify Tickets', screen: 'VerifyTicket' },
  ],
  depot: [
    { icon: 'home', iconLib: MaterialCommunityIcons, label: 'Dashboard', screen: 'Depot' },
    { icon: 'bus', iconLib: MaterialCommunityIcons, label: 'Bus', screen: 'Bus' },
    { icon: 'routes', iconLib: MaterialCommunityIcons, label: 'Route', screen: 'Route' },
    { icon: 'account-group', iconLib: MaterialCommunityIcons, label: 'Staff', screen: 'Staff' },
    { icon: 'wrench', iconLib: MaterialCommunityIcons, label: 'Maintenance', screen: 'Maintenance' },
    { icon: 'chart-bar', iconLib: MaterialCommunityIcons, label: 'Analytics', screen: 'Analytics' },
  ],
  authority: [
    { icon: 'home', iconLib: MaterialCommunityIcons, label: 'Command Center', screen: 'Authority' },
    { icon: 'map', iconLib: MaterialCommunityIcons, label: 'Live Tracking', screen: 'AuthorityLiveTracking' },
    { icon: 'clipboard-list', iconLib: MaterialCommunityIcons, label: 'Assignments', screen: 'AuthorityAssignments' },
    { icon: 'ticket', iconLib: MaterialCommunityIcons, label: 'Booking', screen: 'AuthorityBooking' },
    { icon: 'trending-up', iconLib: MaterialCommunityIcons, label: 'Reports', screen: 'AuthorityReports' },
    { icon: 'cog', iconLib: MaterialCommunityIcons, label: 'Settings', screen: 'Authority' },
  ],
};

const roleConfig: Record<UserRole, { 
  icon: string;
  iconLib: typeof MaterialCommunityIcons;
  title: string;
  gradientColors: string[];
  accentColor: string;
}> = {
  passenger: { 
    icon: 'account',
    iconLib: MaterialCommunityIcons,
    title: 'Passenger Portal',
    gradientColors: ['#06b6d4', '#14b8a6'],
    accentColor: '#06b6d4'
  },
  driver: { 
    icon: 'truck',
    iconLib: MaterialCommunityIcons,
    title: 'Driver Console',
    gradientColors: ['#10b981', '#22c55e'],
    accentColor: '#10b981'
  },
  conductor: { 
    icon: 'account-group',
    iconLib: MaterialCommunityIcons,
    title: 'Conductor Panel',
    gradientColors: ['#f59e0b', '#f97316'],
    accentColor: '#f59e0b'
  },
  depot: { 
    icon: 'office-building',
    iconLib: MaterialCommunityIcons,
    title: 'Depot Management',
    gradientColors: ['#8b5cf6', '#a855f7'],
    accentColor: '#8b5cf6'
  },
  authority: { 
    icon: 'shield',
    iconLib: MaterialCommunityIcons,
    title: 'Authority Command',
    gradientColors: ['#ef4444', '#ec4899'],
    accentColor: '#ef4444'
  },
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const navigation = useNavigation();
  const route = useRoute();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRoute, setActiveRoute] = useState(route.name || 'Passenger');

  if (!user) return null;

  const navItems = roleNavItems[user.role];
  const config = roleConfig[user.role];
  const IconComponent = config.iconLib;

  // Update active route when route changes
  useEffect(() => {
    setActiveRoute(route.name || 'Passenger');
  }, [route.name]);

  const handleLogout = () => {
    logout();
    navigation.navigate('Login' as never);
    setMobileMenuOpen(false);
  };

  const handleNavPress = (screen: string) => {
    navigation.navigate(screen as never);
    setActiveRoute(screen);
    setMobileMenuOpen(false);
  };

  return (
    <View style={styles.container}>
      {/* Mobile Header */}
      <View style={styles.mobileHeader}>
        <View style={styles.mobileHeaderLeft}>
          <View style={[styles.mobileLogo, { backgroundColor: config.accentColor }]}>
            <MaterialCommunityIcons name="bus" size={20} color="#fff" />
          </View>
          <View>
            <Text style={styles.mobileTitle}>SmartTransit</Text>
            <Text style={styles.mobileSubtitle}>{config.title}</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={styles.menuButton}
        >
          <MaterialCommunityIcons name={mobileMenuOpen ? "close" : "menu"} size={24} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      {/* Mobile Menu Modal */}
      <Modal
        visible={mobileMenuOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMobileMenuOpen(false)}
      >
        <View style={styles.mobileMenuOverlay}>
          <View style={styles.mobileMenu}>
            <ScrollView style={styles.mobileMenuScroll}>
              {navItems.map((item) => (
                <TouchableOpacity
                  key={item.label}
                  onPress={() => handleNavPress(item.screen)}
                  style={styles.mobileMenuItem}
                >
                  <item.iconLib name={item.icon as any} size={20} color="#9ca3af" />
                  <Text style={styles.mobileMenuItemText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <View style={styles.mobileMenuFooter}>
              <View style={styles.mobileUserInfo}>
                {user.avatar ? (
                  <Image source={{ uri: user.avatar }} style={{ width: 32, height: 32, borderRadius: 16 }} />
                ) : (
                  <View style={[styles.mobileUserIcon, { backgroundColor: config.accentColor }]}>
                    <IconComponent name={config.icon as any} size={24} color="#fff" />
                  </View>
                )}
                <View>
                  <Text style={styles.mobileUserName}>{user.name}</Text>
                  <Text style={styles.mobileUserRole}>{user.role}</Text>
                </View>
              </View>
            <TouchableOpacity
              onPress={handleLogout}
              style={styles.mobileLogoutButton}
            >
              <MaterialCommunityIcons name="logout" size={20} color="#ef4444" />
              <Text style={styles.mobileLogoutText}>Logout</Text>
            </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Main Content */}
      <View style={styles.content}>
        {children}
      </View>

      {/* Mobile Bottom Navigation */}
      <View style={styles.bottomNav}>
        {navItems.slice(0, 5).map((item) => {
          const isActive = activeRoute === item.screen || 
            (item.screen === 'Passenger' && (activeRoute === 'Passenger' || activeRoute === 'TrackBus')) ||
            (item.screen === 'Driver' && (activeRoute === 'Driver' || activeRoute === 'MyRoute' || activeRoute === 'Schedule' || activeRoute === 'Emergency')) ||
            (item.screen === 'Conductor' && (activeRoute === 'Conductor' || activeRoute === 'IssueTicket' || activeRoute === 'Passengers' || activeRoute === 'Revenue' || activeRoute === 'VerifyTicket')) ||
            (item.screen === 'Depot' && (activeRoute === 'Depot' || activeRoute === 'Bus' || activeRoute === 'Route' || activeRoute === 'Staff' || activeRoute === 'Maintenance' || activeRoute === 'Analytics')) ||
            (item.screen === 'Authority' && (activeRoute === 'Authority')) ||
            (item.screen === 'AuthorityLiveTracking' && (activeRoute === 'AuthorityLiveTracking')) ||
            (item.screen === 'AuthorityAssignments' && (activeRoute === 'AuthorityAssignments')) ||
            (item.screen === 'AuthorityBooking' && (activeRoute === 'AuthorityBooking')) ||
            (item.screen === 'AuthorityReports' && (activeRoute === 'AuthorityReports'));
          return (
            <TouchableOpacity
              key={item.label}
              onPress={() => handleNavPress(item.screen)}
              style={styles.bottomNavItem}
              activeOpacity={0.7}
            >
              <item.iconLib 
                name={item.icon as any} 
                size={22} 
                color={isActive ? '#06b6d4' : '#6b7280'} 
              />
              <Text style={[styles.bottomNavLabel, { color: isActive ? '#06b6d4' : '#6b7280' }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  mobileHeader: {
    height: 64,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  mobileHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mobileLogo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  mobileSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  menuButton: {
    padding: 8,
  },
  mobileMenuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  mobileMenu: {
    flex: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.98)',
    marginTop: 64,
    paddingTop: 16,
  },
  mobileMenuScroll: {
    flex: 1,
  },
  mobileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  mobileMenuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#9ca3af',
  },
  mobileMenuFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  mobileUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  mobileUserIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileUserName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
  mobileUserRole: {
    fontSize: 14,
    color: '#9ca3af',
    textTransform: 'capitalize',
  },
  mobileLogoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 12,
  },
  mobileLogoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ef4444',
  },
  content: {
    flex: 1,
    padding: 16,
    paddingBottom: 80, // Space for bottom nav
    backgroundColor: '#0f172a', // Dark background
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 16,
  },
  bottomNavItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flex: 1,
    paddingVertical: 4,
  },
  bottomNavLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 2,
  },
});
