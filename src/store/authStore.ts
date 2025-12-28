import { create } from 'zustand';
import { persist } from 'zustand/middleware';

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
  registeredUsers: Record<string, { user: User; password: string }>;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  setRole: (role: UserRole) => void;
}

// Admin-provided emails for non-passenger roles
// In a real app, this would be managed by the admin panel
const adminEmails: Record<Exclude<UserRole, 'passenger'>, string[]> = {
  driver: [
    'driver1@transit.com',
    'driver2@transit.com',
    'driver3@transit.com',
    'driver@demo.com', // Demo email
  ],
  conductor: [
    'conductor1@transit.com',
    'conductor2@transit.com',
    'conductor3@transit.com',
    'conductor@demo.com', // Demo email
  ],
  depot: [
    'depot1@transit.com',
    'depot2@transit.com',
    'depot@demo.com', // Demo email
  ],
  authority: [
    'authority1@transit.com',
    'authority2@transit.com',
    'authority@demo.com', // Demo email
  ],
};

// Mock users for demo
const mockUsers: Record<UserRole, User> = {
  passenger: {
    id: 'p1',
    name: 'Alex Johnson',
    email: 'passenger@demo.com',
    role: 'passenger',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  driver: {
    id: 'd1',
    name: 'Michael Chen',
    email: 'driver@demo.com',
    role: 'driver',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
  conductor: {
    id: 'c1',
    name: 'Sarah Williams',
    email: 'conductor@demo.com',
    role: 'conductor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  depot: {
    id: 'dp1',
    name: 'James Rodriguez',
    email: 'depot@demo.com',
    role: 'depot',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  },
  authority: {
    id: 'a1',
    name: 'Director Emily Park',
    email: 'authority@demo.com',
    role: 'authority',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      registeredUsers: {},
      login: async (email: string, password: string, role: UserRole) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const state = get();
        
        // Check registered users first
        const userKey = `${email}_${role}`;
        if (state.registeredUsers[userKey]) {
          const registered = state.registeredUsers[userKey];
          if (registered.password === password) {
            set({ user: registered.user, isAuthenticated: true });
            return true;
          }
          throw new Error('Invalid password');
        }
        
        // Fall back to mock users for demo
        // For demo, any password works
        const user = mockUsers[role];
        set({ user, isAuthenticated: true });
        return true;
      },
      signup: async (name: string, email: string, password: string, role: UserRole) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const state = get();
        const userKey = `${email}_${role}`;
        
        // Check if user already exists
        if (state.registeredUsers[userKey]) {
          throw new Error('An account with this email already exists');
        }
        
        // Validate email for non-passenger roles
        if (role !== 'passenger') {
          const allowedEmails = adminEmails[role];
          if (!allowedEmails.includes(email.toLowerCase())) {
            throw new Error(`This email is not authorized for ${roleConfig[role].title} role. Please use an email provided by the admin.`);
          }
        }
        
        // Create new user
        const newUser: User = {
          id: `${role}_${Date.now()}`,
          name: name.trim(),
          email: email.toLowerCase().trim(),
          role,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        };
        
        // Store registered user
        const updatedUsers = {
          ...state.registeredUsers,
          [userKey]: { user: newUser, password },
        };
        
        set({ 
          registeredUsers: updatedUsers,
          user: newUser, 
          isAuthenticated: true 
        });
        
        return true;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      setRole: (role: UserRole) => {
        const user = mockUsers[role];
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: 'bus-auth-storage',
    }
  )
);

// Helper for role config (used in signup validation)
const roleConfig: Record<UserRole, { title: string }> = {
  passenger: { title: 'Passenger' },
  driver: { title: 'Driver' },
  conductor: { title: 'Conductor' },
  depot: { title: 'Depot Manager' },
  authority: { title: 'Transport Authority' },
};
