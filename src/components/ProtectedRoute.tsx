import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useAuthStore, UserRole } from '@/store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuthStore();
  const navigation = useNavigation();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      // @ts-ignore
      navigation.navigate('Login');
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      // Redirect to their correct dashboard
      const roleRoutes: Record<UserRole, string> = {
        passenger: 'Passenger',
        driver: 'Driver',
        conductor: 'Conductor',
        depot: 'Depot',
        authority: 'Authority',
      };
      // @ts-ignore
      navigation.navigate(roleRoutes[user.role]);
    }
  }, [isAuthenticated, user, allowedRoles, navigation]);

  if (!isAuthenticated || !user) {
    return null;
  }

  if (!allowedRoles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}
