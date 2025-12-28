import { create } from 'zustand';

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
  selectedBus: Bus | null;
  selectedRoute: Route | null;
  setSelectedBus: (bus: Bus | null) => void;
  setSelectedRoute: (route: Route | null) => void;
  updateBusPosition: (busId: string, lat: number, lng: number) => void;
  bookTicket: (ticket: Omit<Ticket, 'id' | 'bookedAt'>) => void;
}

// Mock data for demo
const mockStops: BusStop[] = [
  { id: 's1', name: 'Central Station', lat: 40.7128, lng: -74.006, passengersWaiting: 12 },
  { id: 's2', name: 'City Hall', lat: 40.7135, lng: -74.0079, passengersWaiting: 8 },
  { id: 's3', name: 'Tech Park', lat: 40.7155, lng: -74.0125, passengersWaiting: 15 },
  { id: 's4', name: 'University Ave', lat: 40.7178, lng: -74.0148, passengersWaiting: 22 },
  { id: 's5', name: 'Medical Center', lat: 40.72, lng: -74.018, passengersWaiting: 6 },
  { id: 's6', name: 'Shopping District', lat: 40.7225, lng: -74.0205, passengersWaiting: 18 },
  { id: 's7', name: 'Riverside Terminal', lat: 40.725, lng: -74.023, passengersWaiting: 10 },
];

const mockRoutes: Route[] = [
  {
    id: 'r1',
    name: 'Central - Riverside Express',
    number: 'A1',
    stops: mockStops,
    color: '#06B6D4',
    activeBuses: 4,
    totalDistance: 12.5,
    avgDuration: 35,
  },
  {
    id: 'r2',
    name: 'Tech Park Connector',
    number: 'B2',
    stops: mockStops.slice(2, 6),
    color: '#10B981',
    activeBuses: 3,
    totalDistance: 8.2,
    avgDuration: 22,
  },
  {
    id: 'r3',
    name: 'University Loop',
    number: 'C3',
    stops: mockStops.slice(1, 5),
    color: '#F59E0B',
    activeBuses: 2,
    totalDistance: 6.8,
    avgDuration: 18,
  },
];

const mockBuses: Bus[] = [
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
    nextStop: mockStops[2],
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
    nextStop: mockStops[5],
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
    nextStop: mockStops[3],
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
    nextStop: mockStops[4],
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
    nextStop: mockStops[2],
    eta: 4,
    todayRevenue: 385.5,
    todayTrips: 5,
  },
];

export const useBusStore = create<BusState>((set) => ({
  buses: mockBuses,
  routes: mockRoutes,
  tickets: [],
  selectedBus: null,
  selectedRoute: null,
  setSelectedBus: (bus) => set({ selectedBus: bus }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),
  updateBusPosition: (busId, lat, lng) =>
    set((state) => ({
      buses: state.buses.map((bus) =>
        bus.id === busId ? { ...bus, currentLat: lat, currentLng: lng } : bus
      ),
    })),
  bookTicket: (ticketData) =>
    set((state) => ({
      tickets: [
        ...state.tickets,
        {
          ...ticketData,
          id: `t${Date.now()}`,
          bookedAt: new Date(),
        },
      ],
    })),
}));
