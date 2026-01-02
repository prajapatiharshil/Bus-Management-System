import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect } from 'react';
import './src/index.css';

// Firebase imports
import { initializeDatabase } from './src/lib/firebaseService';
import { useAuthStore } from './src/store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from 'react-native';

// Pages
import Index from './src/pages/Index';
import Login from './src/pages/Login';
import SignUp from './src/pages/SignUp';
import Install from './src/pages/Install';
import NotFound from './src/pages/NotFound';
import PassengerDashboard from './src/pages/passenger/PassengerDashboard';
import BookTicket from './src/pages/passenger/BookTicket';
import MyTickets from './src/pages/passenger/MyTickets';
import TrackBus from './src/pages/passenger/TrackBus';
import Notifications from './src/pages/passenger/Notifications';
import DriverDashboard from './src/pages/driver/DriverDashboard';
import MyRoute from './src/pages/driver/MyRoute';
import Schedule from './src/pages/driver/Schedule';
import Emergency from './src/pages/driver/Emergency';
import ConductorDashboard from './src/pages/conductor/ConductorDashboard';
import IssueTicket from './src/pages/conductor/IssueTicket';
import Passengers from './src/pages/conductor/Passengers';
import Revenue from './src/pages/conductor/Revenue';
import VerifyTicket from './src/pages/conductor/VerifyTicket';
import DepotDashboard from './src/pages/depot/DepotDashboard';
import Bus from './src/pages/depot/Bus';
import Route from './src/pages/depot/Route';
import Staff from './src/pages/depot/Staff';
import Maintenance from './src/pages/depot/Maintenance';
import Analytics from './src/pages/depot/Analytics';
import AuthorityDashboard from './src/pages/authority/AuthorityDashboard';
import AuthorityLiveTracking from './src/pages/authority/LiveTracking';
import AuthorityAssignments from './src/pages/authority/Assignments';
import AuthorityBooking from './src/pages/authority/Booking';
import AuthorityReports from './src/pages/authority/Reports';
import { ProtectedRoute } from './src/components/ProtectedRoute';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

function AuthRedirect() {
  const { isAuthenticated, user, checkAuthState } = useAuthStore();
  const navigation = useNavigation();
  
  useEffect(() => {
    // Check authentication state on component mount
    checkAuthState();
  }, [checkAuthState]);
  
  useEffect(() => {
    if (isAuthenticated && user) {
      const roleRoutes = {
        passenger: 'Passenger',
        driver: 'Driver',
        conductor: 'Conductor',
        depot: 'Depot',
        authority: 'Authority',
      };
      // @ts-ignore
      navigation.navigate(roleRoutes[user.role]);
    }
  }, [isAuthenticated, user, navigation]);
  
  return <Index />;
}

// Wrapper components with ProtectedRoute
function ProtectedPassengerDashboard() {
  return (
    <ProtectedRoute allowedRoles={['passenger']}>
      <PassengerDashboard />
    </ProtectedRoute>
  );
}

function ProtectedDriverDashboard() {
  return (
    <ProtectedRoute allowedRoles={['driver']}>
      <DriverDashboard />
    </ProtectedRoute>
  );
}

function ProtectedConductorDashboard() {
  return (
    <ProtectedRoute allowedRoles={['conductor']}>
      <ConductorDashboard />
    </ProtectedRoute>
  );
}

function ProtectedDepotDashboard() {
  return (
    <ProtectedRoute allowedRoles={['depot']}>
      <DepotDashboard />
    </ProtectedRoute>
  );
}

function ProtectedAuthorityDashboard() {
  return (
    <ProtectedRoute allowedRoles={['authority']}>
      <AuthorityDashboard />
    </ProtectedRoute>
  );
}

function ProtectedAuthorityLiveTracking() {
  return (
    <ProtectedRoute allowedRoles={['authority']}>
      <AuthorityLiveTracking />
    </ProtectedRoute>
  );
}

function ProtectedAuthorityAssignments() {
  return (
    <ProtectedRoute allowedRoles={['authority']}>
      <AuthorityAssignments />
    </ProtectedRoute>
  );
}

function ProtectedAuthorityBooking() {
  return (
    <ProtectedRoute allowedRoles={['authority']}>
      <AuthorityBooking />
    </ProtectedRoute>
  );
}

function ProtectedAuthorityReports() {
  return (
    <ProtectedRoute allowedRoles={['authority']}>
      <AuthorityReports />
    </ProtectedRoute>
  );
}

function ProtectedBookTicket() {
  return (
    <ProtectedRoute allowedRoles={['passenger']}>
      <BookTicket />
    </ProtectedRoute>
  );
}

function ProtectedMyTickets() {
  return (
    <ProtectedRoute allowedRoles={['passenger']}>
      <MyTickets />
    </ProtectedRoute>
  );
}

function ProtectedTrackBus() {
  return (
    <ProtectedRoute allowedRoles={['passenger']}>
      <TrackBus />
    </ProtectedRoute>
  );
}

function ProtectedNotifications() {
  return (
    <ProtectedRoute allowedRoles={['passenger']}>
      <Notifications />
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator
              initialRouteName="Index"
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen name="Index" component={AuthRedirect} />
              <Stack.Screen name="Login" component={Login} />
              <Stack.Screen name="SignUp" component={SignUp} />
              <Stack.Screen name="Install" component={Install} />
              
              <Stack.Screen 
                name="Passenger" 
                component={ProtectedPassengerDashboard}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="BookTicket" 
                component={ProtectedBookTicket}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="MyTickets" 
                component={ProtectedMyTickets}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="TrackBus" 
                component={ProtectedTrackBus}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Notifications" 
                component={ProtectedNotifications}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Driver" 
                component={ProtectedDriverDashboard}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="MyRoute" 
                component={MyRoute}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Schedule" 
                component={Schedule}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Emergency" 
                component={Emergency}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Conductor" 
                component={ProtectedConductorDashboard}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="IssueTicket" 
                component={IssueTicket}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Passengers" 
                component={Passengers}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Revenue" 
                component={Revenue}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="VerifyTicket" 
                component={VerifyTicket}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Depot"
                component={ProtectedDepotDashboard}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Bus" 
                component={Bus}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Route" 
                component={Route}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Staff" 
                component={Staff}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Maintenance" 
                component={Maintenance}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Analytics" 
                component={Analytics}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="Authority"
                component={ProtectedAuthorityDashboard}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="AuthorityLiveTracking"
                component={ProtectedAuthorityLiveTracking}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="AuthorityAssignments"
                component={ProtectedAuthorityAssignments}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="AuthorityBooking"
                component={ProtectedAuthorityBooking}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen 
                name="AuthorityReports"
                component={ProtectedAuthorityReports}
                options={{ headerShown: false }}
              />
              
              <Stack.Screen name="NotFound" component={NotFound} />
            </Stack.Navigator>
          </NavigationContainer>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

