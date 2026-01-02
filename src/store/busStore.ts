import { create } from 'zustand';
import { dbService, Bus as BusType, Route as RouteType, Ticket as TicketType, MaintenanceReminder as MaintenanceReminderType } from '../lib/firebaseService';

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



interface BusState {
  buses: Bus[];
  routes: Route[];
  tickets: Ticket[];
  maintenanceReminders: MaintenanceReminderType[];
  loading: boolean;
  selectedBus: Bus | null;
  selectedRoute: Route | null;
  setSelectedBus: (bus: Bus | null) => void;
  setSelectedRoute: (route: Route | null) => void;
  loadBusData: () => Promise<void>;
  updateBusPosition: (busId: string, lat: number, lng: number) => void;
  bookTicket: (ticket: Omit<Ticket, 'id' | 'bookedAt' | 'fare'>, routeId: string) => Promise<Ticket>;
  addBus: (busData: Omit<Bus, 'id'>) => Promise<void>;
  updateBus: (busId: string, updates: Partial<Bus>) => Promise<void>;
  deleteBus: (busId: string) => Promise<void>;
  addRoute: (routeData: Omit<Route, 'id'>) => Promise<void>;
  updateRoute: (routeId: string, updates: Partial<Route>) => Promise<void>;
  deleteRoute: (routeId: string) => Promise<void>;
  addMaintenanceReminder: (reminderData: Omit<MaintenanceReminderType, 'id' | 'createdAt'>) => Promise<void>;
  updateMaintenanceReminder: (reminderId: string, updates: Partial<MaintenanceReminderType>) => Promise<void>;
  deleteMaintenanceReminder: (reminderId: string) => Promise<void>;
}

export const useBusStore = create<BusState>((set, get) => ({
  buses: [],
  routes: [],
  tickets: [],
  maintenanceReminders: [],
  loading: false,
  selectedBus: null,
  selectedRoute: null,
  setSelectedBus: (bus) => set({ selectedBus: bus }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  loadBusData: async () => {
    try {
      set({ loading: true });
      
      // Load buses
      const buses = await dbService.buses.getAll();
      
      // Load routes
      const routes = await dbService.routes.getAll();
      
      // Load all tickets (for cross-user visibility)
      const tickets = await dbService.tickets.getAll();
      
      // Load maintenance reminders
      const maintenanceReminders = await dbService.maintenanceReminders.getAll();
      
      set({ buses, routes, tickets, maintenanceReminders, loading: false });
    } catch (error) {
      console.error('Error loading bus data:', error);
      set({ loading: false });
    }
  },
  updateBusPosition: async (busId, lat, lng) => {
    try {
      // Update in Firebase
      await dbService.buses.updatePosition(busId, lat, lng);
      
      // Update local state
      set((state) => ({
        buses: state.buses.map((bus) =>
          bus.id === busId ? { ...bus, currentLat: lat, currentLng: lng } : bus
        ),
      }));
    } catch (error) {
      console.error('Error updating bus position:', error);
    }
  },
  bookTicket: async (ticketData, routeId) => {
    try {
      const newTicket = await dbService.tickets.create(ticketData, routeId);
      
      // Update local state
      set((state) => ({
        tickets: [...state.tickets, newTicket]
      }));
      
      // Update bus revenue if bus is assigned
      if (newTicket.busId) {
        const currentState = get(); // Get current state using the getter
        const busIndex = currentState.buses.findIndex(bus => bus.id === newTicket.busId);
        if (busIndex !== -1) {
          const updatedBuses = [...currentState.buses];
          updatedBuses[busIndex] = {
            ...updatedBuses[busIndex],
            todayRevenue: updatedBuses[busIndex].todayRevenue + newTicket.fare,
            todayTrips: updatedBuses[busIndex].todayTrips + 1,
            currentPassengers: updatedBuses[busIndex].currentPassengers + 1
          };
          
          set({ buses: updatedBuses });
        }
      }
      
      return newTicket;
    } catch (error) {
      console.error('Error booking ticket:', error);
      throw error;
    }
  },
  
  addBus: async (busData) => {
    try {
      const newBus = await dbService.buses.create(busData);
      
      // Update local state
      set((state) => ({
        buses: [...state.buses, newBus]
      }));
    } catch (error) {
      console.error('Error adding bus:', error);
      throw error;
    }
  },
  
  updateBus: async (busId, updates) => {
    try {
      await dbService.buses.update(busId, updates);
      
      // Update local state
      set((state) => ({
        buses: state.buses.map((bus) =>
          bus.id === busId ? { ...bus, ...updates } : bus
        ),
      }));
    } catch (error) {
      console.error('Error updating bus:', error);
      throw error;
    }
  },
  
  deleteBus: async (busId) => {
    try {
      await dbService.buses.delete(busId);
      
      // Update local state
      set((state) => ({
        buses: state.buses.filter((bus) => bus.id !== busId),
      }));
    } catch (error) {
      console.error('Error deleting bus:', error);
      throw error;
    }
  },
  
  addRoute: async (routeData) => {
    try {
      const newRoute = await dbService.routes.create(routeData);
      
      // Update local state
      set((state) => ({
        routes: [...state.routes, newRoute]
      }));
    } catch (error) {
      console.error('Error adding route:', error);
      throw error;
    }
  },
  
  updateRoute: async (routeId, updates) => {
    try {
      await dbService.routes.update(routeId, updates);
      
      // Update local state
      set((state) => ({
        routes: state.routes.map((route) =>
          route.id === routeId ? { ...route, ...updates } : route
        ),
      }));
    } catch (error) {
      console.error('Error updating route:', error);
      throw error;
    }
  },
  
  deleteRoute: async (routeId) => {
    try {
      await dbService.routes.delete(routeId);
      
      // Update local state
      set((state) => ({
        routes: state.routes.filter((route) => route.id !== routeId),
      }));
    } catch (error) {
      console.error('Error deleting route:', error);
      throw error;
    }
  },
  
  addMaintenanceReminder: async (reminderData) => {
    try {
      const newReminder = await dbService.maintenanceReminders.create(reminderData);
      
      // Update local state
      set((state) => ({
        maintenanceReminders: [...state.maintenanceReminders, newReminder]
      }));
    } catch (error) {
      console.error('Error adding maintenance reminder:', error);
      throw error;
    }
  },
  
  updateMaintenanceReminder: async (reminderId, updates) => {
    try {
      await dbService.maintenanceReminders.update(reminderId, updates);
      
      // Update local state
      set((state) => ({
        maintenanceReminders: state.maintenanceReminders.map((reminder) =>
          reminder.id === reminderId ? { ...reminder, ...updates } : reminder
        ),
      }));
    } catch (error) {
      console.error('Error updating maintenance reminder:', error);
      throw error;
    }
  },
  
  deleteMaintenanceReminder: async (reminderId) => {
    try {
      await dbService.maintenanceReminders.delete(reminderId);
      
      // Update local state
      set((state) => ({
        maintenanceReminders: state.maintenanceReminders.filter((reminder) => reminder.id !== reminderId),
      }));
    } catch (error) {
      console.error('Error deleting maintenance reminder:', error);
      throw error;
    }
  },
}));
