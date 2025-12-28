import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Map, Bus, Users, TrendingUp, AlertTriangle, Clock,
  BarChart3, FileText, Settings, Shield, Activity,
  MapPin, Ticket, Building2, MessageSquare, Download,
  Filter, Search, ChevronDown
} from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { GlassCard } from '@/components/ui/GlassCard';
import { PremiumButton } from '@/components/ui/PremiumButton';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useBusStore } from '@/store/busStore';
import { Input } from '@/components/ui/input';

const recentComplaints = [
  { id: 1, type: 'Delay', route: 'A1', status: 'pending', time: '2 hours ago' },
  { id: 2, type: 'Overcrowding', route: 'B2', status: 'resolved', time: '5 hours ago' },
  { id: 3, type: 'Driver Behavior', route: 'C3', status: 'investigating', time: '1 day ago' },
];

const systemAlerts = [
  { id: 1, message: 'Bus BUS-007 requires immediate brake inspection', severity: 'high' },
  { id: 2, message: 'Route A1 experiencing higher than usual demand', severity: 'medium' },
  { id: 3, message: 'System maintenance scheduled for tonight 2 AM', severity: 'low' },
];

export default function AuthorityDashboard() {
  const { buses, routes } = useBusStore();
  const [searchQuery, setSearchQuery] = useState('');

  const activeBuses = buses.filter(b => b.status === 'active').length;
  const totalPassengers = buses.reduce((sum, bus) => sum + bus.currentPassengers, 0);
  const totalRevenue = buses.reduce((sum, bus) => sum + bus.todayRevenue, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Command Center Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <Shield className="w-8 h-8 text-rose-400" />
              Command Center
            </h1>
            <p className="text-gray-400 mt-1">
              City Transport Authority • Real-time Operations
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Search buses, routes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white w-64"
              />
            </div>
            <PremiumButton variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </PremiumButton>
            <PremiumButton>
              <BarChart3 className="w-4 h-4 mr-2" />
              Reports
            </PremiumButton>
          </div>
        </motion.div>

        {/* Real-time Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { icon: Bus, label: 'Active Buses', value: activeBuses, total: buses.length, color: 'cyan' },
            { icon: MapPin, label: 'Routes Operating', value: routes.length, color: 'emerald' },
            { icon: Users, label: 'Current Passengers', value: totalPassengers, color: 'violet' },
            { icon: TrendingUp, label: "Today's Revenue", value: totalRevenue, prefix: '$', color: 'amber' },
            { icon: Activity, label: 'System Health', value: 98, suffix: '%', color: 'rose' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="p-4" hover>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl bg-${stat.color}-500/20`}>
                    <stat.icon className={`w-4 h-4 text-${stat.color}-400`} />
                  </div>
                  <div>
                    <AnimatedCounter 
                      value={stat.value} 
                      prefix={stat.prefix}
                      suffix={stat.total ? `/${stat.total}` : stat.suffix}
                      className="text-xl font-bold text-white"
                    />
                    <p className="text-gray-400 text-xs">{stat.label}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* City Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Map className="w-5 h-5 text-cyan-400" />
                  City-Wide Tracking
                </h2>
                <div className="flex items-center gap-2">
                  <PremiumButton variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </PremiumButton>
                  <PremiumButton size="sm">
                    Full Screen
                  </PremiumButton>
                </div>
              </div>

              <div className="h-80 lg:h-96 rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 border border-white/10 relative overflow-hidden">
                {/* Animated bus markers */}
                {buses.map((bus, i) => (
                  <motion.div
                    key={bus.id}
                    className={`absolute w-6 h-6 rounded-full ${
                      bus.status === 'active' 
                        ? 'bg-cyan-500 shadow-lg shadow-cyan-500/50' 
                        : 'bg-gray-500'
                    } flex items-center justify-center`}
                    style={{
                      left: `${20 + (i * 15) % 60}%`,
                      top: `${25 + (i * 12) % 50}%`,
                    }}
                    animate={bus.status === 'active' ? {
                      scale: [1, 1.1, 1],
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    <Bus className="w-3 h-3 text-white" />
                  </motion.div>
                ))}

                {/* Route lines (simplified) */}
                <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
                  <path
                    d="M 50 100 Q 150 50 250 100 T 450 100"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    d="M 100 200 Q 200 150 300 200 T 500 200"
                    stroke="#10B981"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 flex gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-cyan-500" />
                    <span className="text-gray-400">Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-gray-400">Delayed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-gray-500" />
                    <span className="text-gray-400">Idle</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Alerts & Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* System Alerts */}
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                System Alerts
              </h2>
              <div className="space-y-3">
                {systemAlerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`p-3 rounded-xl border ${
                      alert.severity === 'high' 
                        ? 'bg-red-500/10 border-red-500/30' 
                        : alert.severity === 'medium'
                        ? 'bg-amber-500/10 border-amber-500/30'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-1.5 rounded-lg ${
                        alert.severity === 'high' 
                          ? 'bg-red-500/20' 
                          : alert.severity === 'medium'
                          ? 'bg-amber-500/20'
                          : 'bg-white/10'
                      }`}>
                        <AlertTriangle className={`w-3.5 h-3.5 ${
                          alert.severity === 'high' 
                            ? 'text-red-400' 
                            : alert.severity === 'medium'
                            ? 'text-amber-400'
                            : 'text-gray-400'
                        }`} />
                      </div>
                      <p className="text-sm text-gray-300">{alert.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Ticket, label: 'Book Ticket', color: 'cyan' },
                  { icon: Bus, label: 'Assign Bus', color: 'emerald' },
                  { icon: Users, label: 'Manage Staff', color: 'violet' },
                  { icon: FileText, label: 'Reports', color: 'amber' },
                ].map((action) => (
                  <motion.button
                    key={action.label}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <action.icon className={`w-6 h-6 mx-auto mb-2 text-${action.color}-400`} />
                    <span className="text-sm text-gray-300">{action.label}</span>
                  </motion.button>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Route Performance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-violet-400" />
                  Route Performance
                </h2>
                <select className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                  <option>Today</option>
                  <option>This Week</option>
                  <option>This Month</option>
                </select>
              </div>

              <div className="space-y-4">
                {routes.map((route, index) => (
                  <motion.div
                    key={route.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                          style={{ backgroundColor: route.color }}
                        >
                          {route.number}
                        </div>
                        <div>
                          <p className="text-white font-medium">{route.name}</p>
                          <p className="text-xs text-gray-500">{route.stops.length} stops • {route.totalDistance} km</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-emerald-400 font-bold">
                          ${(Math.random() * 1000 + 500).toFixed(0)}
                        </p>
                        <p className="text-xs text-gray-500">revenue</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-white font-semibold">{route.activeBuses}</p>
                        <p className="text-xs text-gray-500">Buses</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold">{Math.floor(Math.random() * 500 + 200)}</p>
                        <p className="text-xs text-gray-500">Passengers</p>
                      </div>
                      <div>
                        <p className="text-white font-semibold">{route.avgDuration}m</p>
                        <p className="text-xs text-gray-500">Avg Time</p>
                      </div>
                      <div>
                        <p className="text-emerald-400 font-semibold">94%</p>
                        <p className="text-xs text-gray-500">On-time</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Recent Complaints */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-rose-400" />
                  Recent Complaints
                </h2>
              </div>

              <div className="space-y-4">
                {recentComplaints.map((complaint, index) => (
                  <motion.div
                    key={complaint.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{complaint.type}</span>
                      <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        complaint.status === 'resolved' 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : complaint.status === 'pending'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-cyan-500/20 text-cyan-400'
                      }`}>
                        {complaint.status}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Route {complaint.route}</span>
                      <span>{complaint.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <PremiumButton variant="outline" style={{ width: '100%', marginTop: 16 }}>
                View All Complaints
              </PremiumButton>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
