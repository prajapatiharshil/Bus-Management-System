import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService, dbService, User as FirebaseUser } from '../lib/firebaseService';

export type UserRole = 'passenger' | 'driver' | 'conductor' | 'depot' | 'authority';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  checkAuthState: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      loading: true,
      login: async (email: string, password: string) => {
        try {
          set({ loading: true });
          const user = await authService.signIn(email, password);
          set({ user, isAuthenticated: true, loading: false });
          return true;
        } catch (error) {
          set({ loading: false });
          console.error('Login error:', error);
          throw error;
        }
      },
      signup: async (name: string, email: string, password: string, role: UserRole) => {
        try {
          set({ loading: true });
          const user = await authService.signUp(name, email, password, role);
          set({ user, isAuthenticated: true, loading: false });
          return true;
        } catch (error) {
          set({ loading: false });
          console.error('Signup error:', error);
          throw error;
        }
      },
      logout: async () => {
        try {
          await authService.signOut();
          set({ user: null, isAuthenticated: false, loading: false });
        } catch (error) {
          console.error('Logout error:', error);
          set({ user: null, isAuthenticated: false, loading: false });
        }
      },
      checkAuthState: async () => {
        try {
          const currentUser = await authService.getCurrentUser();
          if (currentUser) {
            // Get user profile from Firestore
            const userProfile = await dbService.users.getById(currentUser.uid);
            if (userProfile) {
              set({ user: userProfile, isAuthenticated: true, loading: false });
            } else {
              set({ user: null, isAuthenticated: false, loading: false });
            }
          } else {
            set({ user: null, isAuthenticated: false, loading: false });
          }
        } catch (error) {
          console.error('Check auth state error:', error);
          set({ user: null, isAuthenticated: false, loading: false });
        }
      }
    }),
    {
      name: 'bus-auth-storage',
    }
  )
);
