import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  User as FirebaseUser,
  onAuthStateChanged
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  getDocs,
  addDoc,
  serverTimestamp,
  orderBy,
  limit,
  QuerySnapshot,
  DocumentData
} from 'firebase/firestore';
import { auth, db } from './firebase';

// Verify Firebase is properly initialized
try {
  // This will throw an error if Firebase isn't properly configured
  if (!auth || !db) {
    throw new Error('Firebase services not properly initialized');
  }
} catch (error) {
  console.error('Firebase initialization error:', error);
  console.error('Make sure your .env file has all required Firebase configuration values');
  console.error('See FIX_API_KEY_ERROR.md for setup instructions');
  throw error;
}

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'passenger' | 'driver' | 'conductor' | 'depot' | 'authority';
  avatar?: string;
  createdAt?: Date;
  lastLoginAt?: Date;
}

// Bus types
export interface BusStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  passengersWaiting: number;
}

export interface Bus {
  id: string;
  number: string;
  routeId: string;
  routeName: string;
  driverId: string;
  driverName: string;
  conductorId: string;
  conductorName: string;
  currentLat: number;
  currentLng: number;
  heading: number;
  speed: number;
  status: 'active' | 'idle' | 'maintenance' | 'breakdown';
  crowdLevel: 'low' | 'medium' | 'high';
  capacity: number;
  currentPassengers: number;
  nextStop: BusStop;
  eta: number; // minutes
  todayRevenue: number;
  todayTrips: number;
}

export interface Route {
  id: string;
  name: string;
  number: string;
  stops: BusStop[];
  color: string;
  activeBuses: number;
  totalDistance: number;
  avgDuration: number;
  price: number;
}

export interface Ticket {
  id: string;
  busId: string;
  passengerId: string;
  fromStop: BusStop;
  toStop: BusStop;
  fare: number;
  status: 'booked' | 'active' | 'completed' | 'cancelled';
  bookedAt: Date;
  boardedAt?: Date;
  completedAt?: Date;
}

export interface MaintenanceReminder {
  id: string;
  busId: string;
  busNumber: string;
  issue: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: Date;
  description?: string;
}

// Firebase Authentication Service
export const authService = {
  // Sign up a new user
  signUp: async (name: string, email: string, password: string, role: User['role']): Promise<User> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Create user profile in Firestore
      const userProfile: User = {
        id: user.uid,
        name,
        email: user.email || email,
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
        createdAt: new Date()
      };
      
      await setDoc(doc(db, 'users', user.uid), userProfile);
      
      return userProfile;
    } catch (error) {
      console.error('Error signing up:', error);
      throw error;
    }
  },

  // Sign in user
  signIn: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Get user profile from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        throw new Error('User profile not found');
      }
      
      const userData = userDoc.data() as User;
      
      // Update last login
      await updateDoc(doc(db, 'users', user.uid), {
        lastLoginAt: serverTimestamp()
      });
      
      return userData;
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  },

  // Sign out
  signOut: async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  },

  // Get current user
  getCurrentUser: (): Promise<FirebaseUser | null> => {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        unsubscribe();
        resolve(user);
      });
    });
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return auth.currentUser !== null;
  }
};

// Firebase Database Service
export const dbService = {
  // Users
  users: {
    // Get user by ID
    getById: async (userId: string): Promise<User | null> => {
      try {
        const userDoc = await getDoc(doc(db, 'users', userId));
        if (userDoc.exists()) {
          return { id: userDoc.id, ...userDoc.data() } as User;
        }
        return null;
      } catch (error) {
        console.error('Error getting user:', error);
        throw error;
      }
    },

    // Update user profile
    updateProfile: async (userId: string, updates: Partial<User>): Promise<void> => {
      try {
        await updateDoc(doc(db, 'users', userId), updates);
      } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
      }
    }
  },

  // Buses
  buses: {
    // Get all buses
    getAll: async (): Promise<Bus[]> => {
      try {
        const busesQuery = query(collection(db, 'buses'));
        const querySnapshot = await getDocs(busesQuery);
        
        return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Bus[];
      } catch (error) {
        console.error('Error getting buses:', error);
        throw error;
      }
    },

    // Get bus by ID
    getById: async (busId: string): Promise<Bus | null> => {
      try {
        const busDoc = await getDoc(doc(db, 'buses', busId));
        if (busDoc.exists()) {
          return { id: busDoc.id, ...busDoc.data() } as Bus;
        }
        return null;
      } catch (error) {
        console.error('Error getting bus:', error);
        throw error;
      }
    },

    // Update bus position
    updatePosition: async (busId: string, lat: number, lng: number): Promise<void> => {
      try {
        await updateDoc(doc(db, 'buses', busId), {
          currentLat: lat,
          currentLng: lng,
          lastUpdated: serverTimestamp()
        });
      } catch (error) {
        console.error('Error updating bus position:', error);
        throw error;
      }
    },

    // Create a new bus
    create: async (busData: Omit<Bus, 'id'>): Promise<Bus> => {
      try {
        const busRef = await addDoc(collection(db, 'buses'), {
          ...busData,
          createdAt: serverTimestamp()
        });
        
        const newBus: Bus = {
          id: busRef.id,
          ...busData
        };
        
        return newBus;
      } catch (error) {
        console.error('Error creating bus:', error);
        throw error;
      }
    },

    // Update bus details
    update: async (busId: string, updates: Partial<Bus>): Promise<void> => {
      try {
        await updateDoc(doc(db, 'buses', busId), updates);
      } catch (error) {
        console.error('Error updating bus:', error);
        throw error;
      }
    },

    // Delete a bus
    delete: async (busId: string): Promise<void> => {
      try {
        await deleteDoc(doc(db, 'buses', busId));
      } catch (error) {
        console.error('Error deleting bus:', error);
        throw error;
      }
    }
  },

  // Routes
  routes: {
    // Get all routes
    getAll: async (): Promise<Route[]> => {
      try {
        const routesQuery = query(collection(db, 'routes'));
        const querySnapshot = await getDocs(routesQuery);
        
        return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          price: (doc.data() as any).price ?? 0
        })) as Route[];
      } catch (error) {
        console.error('Error getting routes:', error);
        throw error;
      }
    },

    // Get route by ID
    getById: async (routeId: string): Promise<Route | null> => {
      try {
        const routeDoc = await getDoc(doc(db, 'routes', routeId));
        if (routeDoc.exists()) {
          const data = routeDoc.data();
          return { 
            id: routeDoc.id, 
            ...data,
            price: (data as any).price ?? 0 
          } as Route;
        }
        return null;
      } catch (error) {
        console.error('Error getting route:', error);
        throw error;
      }
    },
    
    // Create a new route
    create: async (routeData: Omit<Route, 'id'>): Promise<Route> => {
      try {
        const routeRef = await addDoc(collection(db, 'routes'), {
          ...routeData,
          createdAt: serverTimestamp()
        });
        
        const newRoute: Route = {
          id: routeRef.id,
          ...routeData
        };
        
        return newRoute;
      } catch (error) {
        console.error('Error creating route:', error);
        throw error;
      }
    },
    
    // Update route details
    update: async (routeId: string, updates: Partial<Route>): Promise<void> => {
      try {
        await updateDoc(doc(db, 'routes', routeId), updates);
      } catch (error) {
        console.error('Error updating route:', error);
        throw error;
      }
    },
    
    // Delete a route
    delete: async (routeId: string): Promise<void> => {
      try {
        await deleteDoc(doc(db, 'routes', routeId));
      } catch (error) {
        console.error('Error deleting route:', error);
        throw error;
      }
    }
  },

  // Tickets
  tickets: {
    // Get all tickets
    getAll: async (): Promise<Ticket[]> => {
      try {
        const ticketsQuery = query(collection(db, 'tickets'), orderBy('bookedAt', 'desc'));
        const querySnapshot = await getDocs(ticketsQuery);
        
        return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          fare: (doc.data() as any).fare ?? 0,
          bookedAt: doc.data().bookedAt ? (doc.data().bookedAt as any).toDate() : new Date()
        })) as Ticket[];
      } catch (error) {
        console.error('Error getting all tickets:', error);
        throw error;
      }
    },
    
    // Get tickets for a user
    getByPassengerId: async (passengerId: string): Promise<Ticket[]> => {
      try {
        const ticketsQuery = query(
          collection(db, 'tickets'),
          where('passengerId', '==', passengerId),
          orderBy('bookedAt', 'desc')
        );
        const querySnapshot = await getDocs(ticketsQuery);
        
        return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          fare: (doc.data() as any).fare ?? 0,
          bookedAt: doc.data().bookedAt ? (doc.data().bookedAt as any).toDate() : new Date()
        })) as Ticket[];
      } catch (error) {
        console.error('Error getting tickets:', error);
        throw error;
      }
    },

    // Book a new ticket
    create: async (ticketData: Omit<Ticket, 'id' | 'bookedAt' | 'fare'>, routeId: string): Promise<Ticket> => {
      try {
        // Get the route to determine the fare
        const route = await dbService.routes.getById(routeId);
        const fare = route?.price || 0;
        
        const ticketRef = await addDoc(collection(db, 'tickets'), {
          ...ticketData,
          fare,
          bookedAt: serverTimestamp()
        });
        
        const newTicket: Ticket = {
          id: ticketRef.id,
          ...ticketData,
          fare,
          bookedAt: new Date()
        };
        
        return newTicket;
      } catch (error) {
        console.error('Error creating ticket:', error);
        throw error;
      }
    },

    // Update ticket status
    updateStatus: async (ticketId: string, status: Ticket['status']): Promise<void> => {
      try {
        await updateDoc(doc(db, 'tickets', ticketId), {
          status,
          updatedAt: serverTimestamp()
        });
      } catch (error) {
        console.error('Error updating ticket status:', error);
        throw error;
      }
    }
  },
  
  // Maintenance Reminders
  maintenanceReminders: {
    // Get all maintenance reminders
    getAll: async (): Promise<MaintenanceReminder[]> => {
      try {
        const remindersQuery = query(collection(db, 'maintenanceReminders'), orderBy('dueDate', 'asc'));
        const querySnapshot = await getDocs(remindersQuery);
        
        return querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt ? new Date(doc.data().createdAt.toDate()) : new Date()
        })) as MaintenanceReminder[];
      } catch (error) {
        console.error('Error getting maintenance reminders:', error);
        throw error;
      }
    },
    
    // Get maintenance reminder by ID
    getById: async (reminderId: string): Promise<MaintenanceReminder | null> => {
      try {
        const reminderDoc = await getDoc(doc(db, 'maintenanceReminders', reminderId));
        if (reminderDoc.exists()) {
          const data = reminderDoc.data();
          return { 
            id: reminderDoc.id, 
            ...data,
            createdAt: data.createdAt ? new Date(data.createdAt.toDate()) : new Date()
          } as MaintenanceReminder;
        }
        return null;
      } catch (error) {
        console.error('Error getting maintenance reminder:', error);
        throw error;
      }
    },
    
    // Create a new maintenance reminder
    create: async (reminderData: Omit<MaintenanceReminder, 'id' | 'createdAt'>): Promise<MaintenanceReminder> => {
      try {
        const reminderRef = await addDoc(collection(db, 'maintenanceReminders'), {
          ...reminderData,
          createdAt: serverTimestamp()
        });
        
        const newReminder: MaintenanceReminder = {
          id: reminderRef.id,
          ...reminderData,
          createdAt: new Date()
        };
        
        return newReminder;
      } catch (error) {
        console.error('Error creating maintenance reminder:', error);
        throw error;
      }
    },
    
    // Update maintenance reminder
    update: async (reminderId: string, updates: Partial<MaintenanceReminder>): Promise<void> => {
      try {
        await updateDoc(doc(db, 'maintenanceReminders', reminderId), updates);
      } catch (error) {
        console.error('Error updating maintenance reminder:', error);
        throw error;
      }
    },
    
    // Delete maintenance reminder
    delete: async (reminderId: string): Promise<void> => {
      try {
        await deleteDoc(doc(db, 'maintenanceReminders', reminderId));
      } catch (error) {
        console.error('Error deleting maintenance reminder:', error);
        throw error;
      }
    }
  }
};

// Initialize database collections with default data if they don't exist
export const initializeDatabase = async (): Promise<void> => {
  try {
    // Check if routes collection exists and has data
    const routesSnapshot = await getDocs(query(collection(db, 'routes'), limit(1)));
    if (routesSnapshot.empty) {
      // Add default routes
      const defaultRoutes: Route[] = [
        {
          id: 'r1',
          name: 'Central - Riverside Express',
          number: 'A1',
          stops: [
            { id: 's1', name: 'Central Station', lat: 40.7128, lng: -74.006, passengersWaiting: 12 },
            { id: 's2', name: 'City Hall', lat: 40.7135, lng: -74.0079, passengersWaiting: 8 },
            { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
            { id: 's4', name: 'University Ave', lat: 40.7178, lng: -74.0148, passengersWaiting: 22 },
            { id: 's5', name: 'Medical Center', lat: 40.72, lng: -74.018, passengersWaiting: 6 },
            { id: 's6', name: 'Shopping District', lat: 40.7225, lng: -74.0205, passengersWaiting: 18 },
            { id: 's7', name: 'Riverside Terminal', lat: 40.725, lng: -74.023, passengersWaiting: 10 },
          ],
          color: '#06B6D4',
          activeBuses: 4,
          totalDistance: 12.5,
          avgDuration: 35,
          price: 2.50,
        },
        {
          id: 'r2',
          name: 'Tech Park Connector',
          number: 'B2',
          stops: [
            { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
            { id: 's4', name: 'University Ave', lat: 40.7178, lng: -74.0148, passengersWaiting: 22 },
            { id: 's5', name: 'Medical Center', lat: 40.72, lng: -74.018, passengersWaiting: 6 },
            { id: 's6', name: 'Shopping District', lat: 40.7225, lng: -74.0205, passengersWaiting: 18 },
          ],
          color: '#10B981',
          activeBuses: 3,
          totalDistance: 8.2,
          avgDuration: 22,
          price: 1.75,
        },
        {
          id: 'r3',
          name: 'University Loop',
          number: 'C3',
          stops: [
            { id: 's2', name: 'City Hall', lat: 40.7135, lng: -74.0079, passengersWaiting: 8 },
            { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
            { id: 's4', name: 'University Ave', lat: 40.7178, lng: -74.0148, passengersWaiting: 22 },
            { id: 's5', name: 'Medical Center', lat: 40.72, lng: -74.018, passengersWaiting: 6 },
          ],
          color: '#F59E0B',
          activeBuses: 2,
          totalDistance: 6.8,
          avgDuration: 18,
          price: 2.00,
        },
      ];

      for (const route of defaultRoutes) {
        await setDoc(doc(db, 'routes', route.id), route);
      }
    }

    // Check if buses collection exists and has data
    const busesSnapshot = await getDocs(query(collection(db, 'buses'), limit(1)));
    if (busesSnapshot.empty) {
      // Add default buses
      const defaultBuses: Bus[] = [
        {
          id: 'b1',
          number: 'BUS-001',
          routeId: 'r1',
          routeName: 'Central - Riverside Express',
          driverId: 'd1',
          driverName: 'Michael Chen',
          conductorId: 'c1',
          conductorName: 'Sarah Williams',
          currentLat: 40.714,
          currentLng: -74.009,
          heading: 45,
          speed: 28,
          status: 'active',
          crowdLevel: 'medium',
          capacity: 45,
          currentPassengers: 28,
          nextStop: { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
          eta: 3,
          todayRevenue: 856.5,
          todayTrips: 8,
        },
        {
          id: 'b2',
          number: 'BUS-002',
          routeId: 'r1',
          routeName: 'Central - Riverside Express',
          driverId: 'd2',
          driverName: 'David Kim',
          conductorId: 'c2',
          conductorName: 'Lisa Park',
          currentLat: 40.72,
          currentLng: -74.017,
          heading: 180,
          speed: 32,
          status: 'active',
          crowdLevel: 'low',
          capacity: 45,
          currentPassengers: 15,
          nextStop: { id: 's6', name: 'Shopping District', lat: 40.7225, lng: -74.0205, passengersWaiting: 18 },
          eta: 5,
          todayRevenue: 642.0,
          todayTrips: 6,
        },
        {
          id: 'b3',
          number: 'BUS-003',
          routeId: 'r2',
          routeName: 'Tech Park Connector',
          driverId: 'd3',
          driverName: 'Robert Johnson',
          conductorId: 'c3',
          conductorName: 'Emma Davis',
          currentLat: 40.716,
          currentLng: -74.013,
          heading: 270,
          speed: 0,
          status: 'idle',
          crowdLevel: 'low',
          capacity: 40,
          currentPassengers: 0,
          nextStop: { id: 's4', name: 'University Ave', lat: 40.7178, lng: -74.0148, passengersWaiting: 22 },
          eta: 0,
          todayRevenue: 425.0,
          todayTrips: 4,
        },
        {
          id: 'b4',
          number: 'BUS-004',
          routeId: 'r2',
          routeName: 'Tech Park Connector',
          driverId: 'd4',
          driverName: 'William Lee',
          conductorId: 'c4',
          conductorName: 'Olivia Martinez',
          currentLat: 40.718,
          currentLng: -74.015,
          heading: 90,
          speed: 25,
          status: 'active',
          crowdLevel: 'high',
          capacity: 40,
          currentPassengers: 38,
          nextStop: { id: 's5', name: 'Medical Center', lat: 40.72, lng: -74.018, passengersWaiting: 6 },
          eta: 2,
          todayRevenue: 712.0,
          todayTrips: 7,
        },
        {
          id: 'b5',
          number: 'BUS-005',
          routeId: 'r3',
          routeName: 'University Loop',
          driverId: 'd5',
          driverName: 'Chris Brown',
          conductorId: 'c5',
          conductorName: 'Sophia Wilson',
          currentLat: 40.715,
          currentLng: -74.011,
          heading: 135,
          speed: 18,
          status: 'active',
          crowdLevel: 'medium',
          capacity: 35,
          currentPassengers: 22,
          nextStop: { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
          eta: 4,
          todayRevenue: 385.5,
          todayTrips: 5,
        },
      ];

      for (const bus of defaultBuses) {
        await setDoc(doc(db, 'buses', bus.id), bus);
      }
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};