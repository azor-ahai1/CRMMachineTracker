import React, { useState } from 'react';
import { MapPin, Activity, TrendingUp, AlertCircle, Clock, CheckCircle, Wrench, Users, BarChart3, Bell, Download, Search, Filter, Calendar } from 'lucide-react';
import MapTracking from './MapTracking';

// Dummy Data
const machineData = [
  {
    id: 'M001',
    name: 'Happy Seeder HS-100',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 30.9652, lng: 75.7604 },
    operator: 'Ramesh Kumar',
    farmerName: 'Sukhwinder Singh',
    currentJob: 'Field Seeding - 5.2 acres',
    utilizationToday: 6.5,
    utilizationWeek: 42,
    utilizationMonth: 168,
    idleHours: 2.5,
    lastMaintenance: '2025-10-15',
    nextMaintenance: '2025-11-15',
    areaCovered: 145.3,
    jobsCompleted: 28,
    battery: 87,
    fuelLevel: 65
  },
  {
    id: 'M002',
    name: 'Rotavator RT-250',
    chc: 'CHC Amritsar North',
    district: 'Amritsar',
    state: 'Punjab',
    status: 'IDLE',
    location: { lat: 31.6900, lng: 74.7900 },
    operator: 'Available',
    farmerName: '-',
    currentJob: 'Waiting for booking',
    utilizationToday: 3.2,
    utilizationWeek: 24,
    utilizationMonth: 98,
    idleHours: 8.5,
    lastMaintenance: '2025-10-20',
    nextMaintenance: '2025-11-20',
    areaCovered: 87.5,
    jobsCompleted: 15,
    battery: 92,
    fuelLevel: 80
  },
  {
    id: 'M003',
    name: 'Super Seeder SS-300',
    chc: 'CHC Patiala West',
    district: 'Patiala',
    state: 'Punjab',
    status: 'IN_TRANSIT',
    location: { lat: 30.2700, lng: 76.5100 },
    operator: 'Harpreet Singh',
    farmerName: ' Gurpreet Kaur',
    currentJob: 'Moving to next field',
    utilizationToday: 5.8,
    utilizationWeek: 38,
    utilizationMonth: 156,
    idleHours: 1.2,
    lastMaintenance: '2025-10-10',
    nextMaintenance: '2025-11-10',
    areaCovered: 132.7,
    jobsCompleted: 24,
    battery: 78,
    fuelLevel: 45
  },
  {
    id: 'M004',
    name: 'Mulcher ML-150',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'MAINTENANCE',
    location: { lat: 30.8450, lng: 75.6300 },
    operator: '-',
    farmerName: '-',
    currentJob: 'Under maintenance',
    utilizationToday: 0,
    utilizationWeek: 18,
    utilizationMonth: 142,
    idleHours: 24.0,
    lastMaintenance: '2025-10-24',
    nextMaintenance: '2025-10-28',
    areaCovered: 156.8,
    jobsCompleted: 31,
    battery: 45,
    fuelLevel: 30
  },
  {
    id: 'M005',
    name: 'Baler BL-200',
    chc: 'CHC Jalandhar East',
    district: 'Jalandhar',
    state: 'Punjab',
    status: 'UNAUTHORIZED_USE',
    location: { lat: 31.4100, lng: 75.6600 },
    operator: 'Unknown',
    farmerName: '-',
    currentJob: 'Alert: Outside geofence',
    utilizationToday: 4.5,
    utilizationWeek: 32,
    utilizationMonth: 124,
    idleHours: 3.5,
    lastMaintenance: '2025-10-18',
    nextMaintenance: '2025-11-18',
    areaCovered: 98.4,
    jobsCompleted: 19,
    battery: 68,
    fuelLevel: 55
  },
  {
    id: 'M006',
    name: 'Happy Seeder HS-150',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 30.9850, lng: 75.9500 },
    operator: 'Kulwinder Singh',
    farmerName: 'Jaswinder Singh',
    currentJob: 'Field Seeding - 7.5 acres',
    utilizationToday: 7.2,
    utilizationWeek: 45,
    utilizationMonth: 175,
    idleHours: 1.8,
    lastMaintenance: '2025-10-12',
    nextMaintenance: '2025-11-12',
    areaCovered: 162.5,
    jobsCompleted: 32,
    battery: 91,
    fuelLevel: 72
  },
  {
    id: 'M007',
    name: 'Rotavator RT-300',
    chc: 'CHC Amritsar North',
    district: 'Amritsar',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 31.7200, lng: 74.9400 },
    operator: 'Manjit Singh',
    farmerName: 'Baldev Singh',
    currentJob: 'Soil Preparation - 4.8 acres',
    utilizationToday: 5.5,
    utilizationWeek: 38,
    utilizationMonth: 148,
    idleHours: 2.2,
    lastMaintenance: '2025-10-17',
    nextMaintenance: '2025-11-17',
    areaCovered: 125.8,
    jobsCompleted: 26,
    battery: 84,
    fuelLevel: 58
  },
  {
    id: 'M008',
    name: 'Super Seeder SS-350',
    chc: 'CHC Patiala West',
    district: 'Patiala',
    state: 'Punjab',
    status: 'IDLE',
    location: { lat: 30.3300, lng: 76.2700 },
    operator: 'Available',
    farmerName: '-',
    currentJob: 'Waiting for booking',
    utilizationToday: 2.8,
    utilizationWeek: 28,
    utilizationMonth: 112,
    idleHours: 9.2,
    lastMaintenance: '2025-10-19',
    nextMaintenance: '2025-11-19',
    areaCovered: 105.3,
    jobsCompleted: 21,
    battery: 88,
    fuelLevel: 75
  },
  {
    id: 'M009',
    name: 'Mulcher ML-200',
    chc: 'CHC Jalandhar East',
    district: 'Jalandhar',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 31.2750, lng: 75.4400 },
    operator: 'Paramjit Kaur',
    farmerName: 'Amarjit Singh',
    currentJob: 'Mulching - 6.2 acres',
    utilizationToday: 6.8,
    utilizationWeek: 41,
    utilizationMonth: 165,
    idleHours: 1.5,
    lastMaintenance: '2025-10-14',
    nextMaintenance: '2025-11-14',
    areaCovered: 142.7,
    jobsCompleted: 29,
    battery: 79,
    fuelLevel: 62
  },
  {
    id: 'M010',
    name: 'Baler BL-250',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'IN_TRANSIT',
    location: { lat: 30.8900, lng: 75.9800 },
    operator: 'Gurmeet Singh',
    farmerName: ' Baljit Kaur',
    currentJob: 'Moving to next field',
    utilizationToday: 5.2,
    utilizationWeek: 35,
    utilizationMonth: 138,
    idleHours: 2.8,
    lastMaintenance: '2025-10-16',
    nextMaintenance: '2025-11-16',
    areaCovered: 118.9,
    jobsCompleted: 23,
    battery: 82,
    fuelLevel: 68
  },
  {
    id: 'M011',
    name: 'Happy Seeder HS-200',
    chc: 'CHC Amritsar North',
    district: 'Amritsar',
    state: 'Punjab',
    status: 'MAINTENANCE',
    location: { lat: 31.5800, lng: 74.8300 },
    operator: '-',
    farmerName: '-',
    currentJob: 'Under maintenance',
    utilizationToday: 0,
    utilizationWeek: 22,
    utilizationMonth: 135,
    idleHours: 18.0,
    lastMaintenance: '2025-10-23',
    nextMaintenance: '2025-10-29',
    areaCovered: 148.3,
    jobsCompleted: 30,
    battery: 52,
    fuelLevel: 35
  },
  {
    id: 'M012',
    name: 'Rotavator RT-350',
    chc: 'CHC Patiala West',
    district: 'Patiala',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 30.3950, lng: 76.3200 },
    operator: 'Joginder Singh',
    farmerName: 'Harbans Singh',
    currentJob: 'Soil Preparation - 5.5 acres',
    utilizationToday: 6.2,
    utilizationWeek: 40,
    utilizationMonth: 158,
    idleHours: 2.0,
    lastMaintenance: '2025-10-11',
    nextMaintenance: '2025-11-11',
    areaCovered: 138.6,
    jobsCompleted: 27,
    battery: 86,
    fuelLevel: 64
  },
  {
    id: 'M013',
    name: 'Super Seeder SS-400',
    chc: 'CHC Jalandhar East',
    district: 'Jalandhar',
    state: 'Punjab',
    status: 'IDLE',
    location: { lat: 31.3050, lng: 75.7000 },
    operator: 'Available',
    farmerName: '-',
    currentJob: 'Waiting for booking',
    utilizationToday: 3.5,
    utilizationWeek: 26,
    utilizationMonth: 102,
    idleHours: 7.8,
    lastMaintenance: '2025-10-21',
    nextMaintenance: '2025-11-21',
    areaCovered: 92.4,
    jobsCompleted: 18,
    battery: 90,
    fuelLevel: 78
  },
  {
    id: 'M014',
    name: 'Mulcher ML-250',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 30.8100, lng: 75.9100 },
    operator: 'Surinder Kaur',
    farmerName: 'Ranjit Singh',
    currentJob: 'Mulching - 5.8 acres',
    utilizationToday: 6.5,
    utilizationWeek: 42,
    utilizationMonth: 162,
    idleHours: 1.7,
    lastMaintenance: '2025-10-13',
    nextMaintenance: '2025-11-13',
    areaCovered: 151.2,
    jobsCompleted: 31,
    battery: 81,
    fuelLevel: 59
  },
  {
    id: 'M015',
    name: 'Baler BL-300',
    chc: 'CHC Amritsar North',
    district: 'Amritsar',
    state: 'Punjab',
    status: 'IN_TRANSIT',
    location: { lat: 31.6400, lng: 74.9500 },
    operator: 'Avtar Singh',
    farmerName: ' Kuldeep Kaur',
    currentJob: 'Moving to next field',
    utilizationToday: 4.8,
    utilizationWeek: 33,
    utilizationMonth: 128,
    idleHours: 3.2,
    lastMaintenance: '2025-10-18',
    nextMaintenance: '2025-11-18',
    areaCovered: 112.7,
    jobsCompleted: 22,
    battery: 77,
    fuelLevel: 52
  },
  {
    id: 'M016',
    name: 'Happy Seeder HS-250',
    chc: 'CHC Patiala West',
    district: 'Patiala',
    state: 'Punjab',
    status: 'UNAUTHORIZED_USE',
    location: { lat: 30.4500, lng: 76.4200 },
    operator: 'Unknown',
    farmerName: '-',
    currentJob: 'Alert: Outside geofence',
    utilizationToday: 4.2,
    utilizationWeek: 30,
    utilizationMonth: 118,
    idleHours: 4.5,
    lastMaintenance: '2025-10-19',
    nextMaintenance: '2025-11-19',
    areaCovered: 95.8,
    jobsCompleted: 19,
    battery: 65,
    fuelLevel: 48
  },
  {
    id: 'M017',
    name: 'Rotavator RT-400',
    chc: 'CHC Jalandhar East',
    district: 'Jalandhar',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 31.3600, lng: 75.5000 },
    operator: 'Balwinder Singh',
    farmerName: 'Gurdev Singh',
    currentJob: 'Soil Preparation - 6.5 acres',
    utilizationToday: 7.0,
    utilizationWeek: 44,
    utilizationMonth: 172,
    idleHours: 1.2,
    lastMaintenance: '2025-10-10',
    nextMaintenance: '2025-11-10',
    areaCovered: 158.4,
    jobsCompleted: 33,
    battery: 89,
    fuelLevel: 71
  },
  {
    id: 'M018',
    name: 'Super Seeder SS-450',
    chc: 'CHC Ludhiana Central',
    district: 'Ludhiana',
    state: 'Punjab',
    status: 'IDLE',
    location: { lat: 30.8600, lng: 75.9900 },
    operator: 'Available',
    farmerName: '-',
    currentJob: 'Waiting for booking',
    utilizationToday: 2.5,
    utilizationWeek: 20,
    utilizationMonth: 88,
    idleHours: 10.5,
    lastMaintenance: '2025-10-22',
    nextMaintenance: '2025-11-22',
    areaCovered: 78.9,
    jobsCompleted: 16,
    battery: 94,
    fuelLevel: 82
  },
  {
    id: 'M019',
    name: 'Mulcher ML-300',
    chc: 'CHC Amritsar North',
    district: 'Amritsar',
    state: 'Punjab',
    status: 'IN_USE',
    location: { lat: 31.5600, lng: 74.7000 },
    operator: 'Narinder Kaur',
    farmerName: 'Pritam Singh',
    currentJob: 'Mulching - 7.2 acres',
    utilizationToday: 7.5,
    utilizationWeek: 46,
    utilizationMonth: 178,
    idleHours: 0.8,
    lastMaintenance: '2025-10-09',
    nextMaintenance: '2025-11-09',
    areaCovered: 168.5,
    jobsCompleted: 35,
    battery: 92,
    fuelLevel: 76
  },
  {
    id: 'M020',
    name: 'Baler BL-350',
    chc: 'CHC Patiala West',
    district: 'Patiala',
    state: 'Punjab',
    status: 'MAINTENANCE',
    location: { lat: 30.3100, lng: 76.3600 },
    operator: '-',
    farmerName: '-',
    currentJob: 'Under maintenance',
    utilizationToday: 0,
    utilizationWeek: 16,
    utilizationMonth: 125,
    idleHours: 28.0,
    lastMaintenance: '2025-10-25',
    nextMaintenance: '2025-10-30',
    areaCovered: 132.6,
    jobsCompleted: 26,
    battery: 38,
    fuelLevel: 22
  }
];



const chcData = [
  { name: 'CHC Ludhiana Central', machines: 12, active: 8, idle: 2, maintenance: 2, utilization: 78 },
  { name: 'CHC Amritsar North', machines: 10, active: 6, idle: 3, maintenance: 1, utilization: 72 },
  { name: 'CHC Patiala West', machines: 15, active: 11, idle: 3, maintenance: 1, utilization: 82 },
  { name: 'CHC Jalandhar East', machines: 8, active: 5, idle: 2, maintenance: 1, utilization: 68 }
];

const recentAlerts = [
  { id: 1, machine: 'M005', type: 'UNAUTHORIZED', message: 'Machine detected outside assigned field boundary', time: '10 mins ago', severity: 'high' },
  { id: 2, machine: 'M004', type: 'MAINTENANCE', message: 'Scheduled maintenance due', time: '2 hours ago', severity: 'medium' },
  { id: 3, machine: 'M002', type: 'IDLE', message: 'Machine idle for more than 8 hours', time: '5 hours ago', severity: 'low' },
  { id: 4, machine: 'M001', type: 'LOW_FUEL', message: 'Fuel level below 30%', time: '1 day ago', severity: 'medium' }
];

const bookingRequests = [
  { id: 1, farmer: 'Kuldeep Singh', village: 'Mallian', machine: 'Happy Seeder', acres: 8, date: '2025-10-27', status: 'pending' },
  { id: 2, farmer: 'Manjit Kaur', village: 'Raikot', machine: 'Rotavator', acres: 6, date: '2025-10-27', status: 'approved' },
  { id: 3, farmer: 'Balwinder Singh', village: 'Samrala', machine: 'Super Seeder', acres: 12, date: '2025-10-28', status: 'pending' }
];

const statsData = {
  totalMachines: 45,
  activeMachines: 30,
  idleMachines: 10,
  maintenanceMachines: 5,
  avgUtilization: 76,
  totalAreaCovered: 4567,
  totalJobs: 892,
  activeBookings: 23
};

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status) => {
    switch(status) {
      case 'IN_USE': return 'bg-green-100 text-green-800 border-green-300';
      case 'IDLE': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'IN_TRANSIT': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'MAINTENANCE': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'UNAUTHORIZED_USE': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'IN_USE': return <Activity className="w-4 h-4" />;
      case 'IDLE': return <Clock className="w-4 h-4" />;
      case 'IN_TRANSIT': return <MapPin className="w-4 h-4" />;
      case 'MAINTENANCE': return <Wrench className="w-4 h-4" />;
      case 'UNAUTHORIZED_USE': return <AlertCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const filteredMachines = machineData.filter(machine => {
    const matchesStatus = filterStatus === 'all' || machine.status === filterStatus;
    const matchesSearch = machine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         machine.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         machine.chc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Government Header */}
      <header className="bg-white border-b-4 border-orange-500 shadow-md">
        <div className="bg-gradient-to-r from-blue-900 to-green-800 text-white py-2">
          <div className="container mx-auto px-6 flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/100px-Emblem_of_India.svg.png" alt="Emblem" className="h-8" />
              <span>Department of Agriculture & Farmers Welfare</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                System Online
              </span>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">CRM Machine Tracking Platform</h1>
              <p className="text-gray-600 mt-1">Real-Time Monitoring & Performance Assessment</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Alerts (4)
              </button>
              <button className="px-4 py-2 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Reports
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'machines', label: 'Live Machines', icon: Activity },
              { id: 'chc', label: 'CHC Overview', icon: Users },
              { id: 'bookings', label: 'Bookings', icon: Calendar },
              { id: 'alerts', label: 'Alerts', icon: Bell }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-semibold transition-all flex items-center gap-2 ${
                  activeTab === tab.id 
                    ? 'text-blue-900 border-b-3 border-orange-500 bg-blue-50' 
                    : 'text-gray-600 hover:text-blue-900 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-3">
                  <Activity className="w-10 h-10 text-blue-600" />
                  <span className="text-3xl font-bold text-blue-900">{statsData.totalMachines}</span>
                </div>
                <p className="text-gray-600 font-semibold">Total Machines</p>
                <p className="text-sm text-green-600 mt-1">↑ Active monitoring</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-3">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                  <span className="text-3xl font-bold text-green-900">{statsData.activeMachines}</span>
                </div>
                <p className="text-gray-600 font-semibold">Active in Field</p>
                <p className="text-sm text-gray-500 mt-1">{((statsData.activeMachines/statsData.totalMachines)*100).toFixed(0)}% operational</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
                <div className="flex items-center justify-between mb-3">
                  <TrendingUp className="w-10 h-10 text-orange-600" />
                  <span className="text-3xl font-bold text-orange-900">{statsData.avgUtilization}%</span>
                </div>
                <p className="text-gray-600 font-semibold">Avg Utilization</p>
                <p className="text-sm text-green-600 mt-1">↑ 12% from last month</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
                <div className="flex items-center justify-between mb-3">
                  <MapPin className="w-10 h-10 text-purple-600" />
                  <span className="text-3xl font-bold text-purple-900">{statsData.totalAreaCovered}</span>
                </div>
                <p className="text-gray-600 font-semibold">Acres Covered</p>
                <p className="text-sm text-gray-500 mt-1">This month</p>
              </div>
            </div>

            {/* Live Map Placeholder */}
            {/* Live Map */}
            {/* Live Map */}
            <div className="bg-white rounded-xl shadow-md p-5 max-w-4xl mx-auto">
              <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Live Machine Locations
              </h2>
              <div className="h-85 rounded-lg overflow-hidden border-2 border-gray-200">
                <MapTracking machines={machineData} />
              </div>
              <div className="mt-3 flex gap-3 justify-center flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-700 font-medium">In Use</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  <span className="text-xs text-gray-700 font-medium">Idle</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-gray-700 font-medium">In Transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
                  <span className="text-xs text-gray-700 font-medium">Maintenance</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <span className="text-xs text-gray-700 font-medium">Unauthorized</span>
                </div>
              </div>
            </div>

            {/* CHC Performance Summary */}
            {/* CHC Performance Summary */}
            <div className="bg-white rounded-xl shadow-md p-5 max-w-6xl mx-auto">
              <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                CHC Performance Overview
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {chcData.map((chc, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4 border border-blue-200">
                    <h3 className="font-bold text-blue-900 mb-3 text-base">{chc.name}</h3>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-700">{chc.active}</p>
                        <p className="text-xs text-gray-600">Active</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-blue-700">{chc.machines}</p>
                        <p className="text-xs text-gray-600">Total</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-gray-600">Utilization</span>
                        <span className="text-xs font-bold text-blue-900">{chc.utilization}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" style={{width: `${chc.utilization}%`}}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-xl shadow-md p-5 max-w-4xl mx-auto">
              <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Recent Alerts
              </h2>
              <div className="space-y-3">
                {recentAlerts.map(alert => (
                  <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                    alert.severity === 'high' ? 'bg-red-50 border-red-500' :
                    alert.severity === 'medium' ? 'bg-orange-50 border-orange-500' :
                    'bg-yellow-50 border-yellow-500'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-bold text-gray-900 text-sm">{alert.machine}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            alert.severity === 'high' ? 'bg-red-200 text-red-800' :
                            alert.severity === 'medium' ? 'bg-orange-200 text-orange-800' :
                            'bg-yellow-200 text-yellow-800'
                          }`}>{alert.type}</span>
                        </div>
                        <p className="text-xs text-gray-700">{alert.message}</p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'machines' && (
          <div className="space-y-6">
            {/* Filters and Search */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {['all', 'IN_USE', 'IDLE', 'IN_TRANSIT', 'MAINTENANCE', 'UNAUTHORIZED_USE'].map(status => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        filterStatus === status
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'all' ? 'All' : status.replace(/_/g, ' ')}
                    </button>
                  ))}
                </div>
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search machines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Machine Cards */}
            {/* Machine Cards */}
            <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(320px,1fr))] max-w-7xl mx-auto">
              {filteredMachines.map(machine => (
                <div
                  key={machine.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-200 overflow-hidden"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 py-3 bg-blue-50 border-b border-blue-100">
                    <h3 className="text-base font-bold text-blue-900 truncate">{machine.name}</h3>
                    <span
                      className={`px-2.5 py-1 text-xs font-semibold rounded-full border flex items-center gap-1 ${getStatusColor(
                        machine.status
                      )}`}
                    >
                      {getStatusIcon(machine.status)}
                      {machine.status.replace(/_/g, ' ')}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-4 space-y-3">
                    {/* CHC Info */}
                    <div className="text-xs text-gray-600">
                      <p className="font-semibold text-gray-800">{machine.chc}</p>
                      <p>{machine.district}, {machine.state}</p>
                      <p>ID: {machine.id}</p>
                    </div>

                    {/* Quick Stats (Idle, Battery, Fuel) */}
                    <div className="flex justify-between text-[11px] text-gray-700 mt-2 border border-gray-100 rounded-md px-3 py-1.5 bg-gray-50">
                      <span>Idle: <b>{machine.idleHours}h</b></span>
                      <span>Battery: <b>{machine.battery}%</b></span>
                      <span>Fuel: <b>{machine.fuelLevel}%</b></span>
                    </div>

                    {/* Current Job */}
                    <div className="bg-blue-50 rounded-md p-2.5 border border-blue-100 text-xs">
                      <p className="font-semibold text-blue-900">{machine.currentJob}</p>
                      {machine.farmerName !== '-' && (
                        <p className="text-gray-700 mt-0.5">Farmer: <strong>{machine.farmerName} </strong> </p>
                      )}
                      {machine.operator !== '-' && machine.operator !== 'Available' && (
                        <p className="text-gray-700">Operator: <strong>{machine.operator}</strong></p>
                      )}
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-green-50 border border-green-100 rounded-md py-2">
                        <p className="text-[11px] text-gray-600">Today</p>
                        <p className="font-bold text-green-800 text-sm">{machine.utilizationToday}h</p>
                      </div>
                      <div className="bg-purple-50 border border-purple-100 rounded-md py-2">
                        <p className="text-[11px] text-gray-600">Area</p>
                        <p className="font-bold text-purple-800 text-sm">{machine.areaCovered}ac</p>
                      </div>
                      <div className="bg-orange-50 border border-orange-100 rounded-md py-2">
                        <p className="text-[11px] text-gray-600">Next Maintenance</p>
                        <p className="font-bold text-orange-800 text-[12px]">{machine.nextMaintenance}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-4 py-3 bg-gray-50 text-center border-t">
                    <button
                      onClick={() => setSelectedMachine(machine)}
                      className="text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>


          </div>
        )}

        {activeTab === 'chc' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {chcData.map((chc, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-blue-900">{chc.name}</h3>
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-700">{chc.machines}</p>
                      <p className="text-xs text-gray-600">Total</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-700">{chc.active}</p>
                      <p className="text-xs text-gray-600">Active</p>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-700">{chc.idle}</p>
                      <p className="text-xs text-gray-600">Idle</p>
                    </div>
                    <div className="text-center p-3 bg-orange-50 rounded-lg">
                      <p className="text-2xl font-bold text-orange-700">{chc.maintenance}</p>
                      <p className="text-xs text-gray-600">Service</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Utilization Rate</span>
                      <span className="text-sm font-bold text-blue-900">{chc.utilization}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all" 
                        style={{width: `${chc.utilization}%`}}
                      ></div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                      View CHC Dashboard
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* CHC Comparison Chart */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                CHC Performance Comparison
              </h2>
              <div className="space-y-4">
                {chcData.map((chc, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-700">{chc.name}</span>
                      <div className="flex gap-4 text-sm">
                        <span className="text-green-700">Active: {chc.active}</span>
                        <span className="text-blue-700">Total: {chc.machines}</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-6 relative overflow-hidden">
                      <div 
                        className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-end pr-2"
                        style={{width: `${chc.utilization}%`}}
                      >
                        <span className="text-xs font-bold text-white">{chc.utilization}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-6 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Machine Booking Requests
                </h2>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                    {bookingRequests.length} Pending
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {bookingRequests.map(booking => (
                  <div key={booking.id} className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border border-blue-200">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-base font-bold text-blue-900">{booking.farmer}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'approved' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p className="text-gray-500">Village</p>
                            <p className="font-semibold text-gray-800">{booking.village}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Machine</p>
                            <p className="font-semibold text-gray-800">{booking.machine}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Area</p>
                            <p className="font-semibold text-gray-800">{booking.acres} acres</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Date</p>
                            <p className="font-semibold text-gray-800">{booking.date}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {booking.status === 'pending' && (
                          <>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold text-sm">
                              Approve
                            </button>
                            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold text-sm">
                              Reject
                            </button>
                          </>
                        )}
                        {booking.status === 'approved' && (
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm">
                            Assign Machine
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Stats */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-2">
                  <Calendar className="w-8 h-8 text-blue-600" />
                  <span className="text-2xl font-bold text-blue-900">23</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Active Bookings</p>
                <p className="text-xs text-green-600 mt-1">Currently in progress</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                  <span className="text-2xl font-bold text-green-900">156</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Completed This Month</p>
                <p className="text-xs text-gray-500 mt-1">2,345 acres covered</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="w-8 h-8 text-yellow-600" />
                  <span className="text-2xl font-bold text-yellow-900">3</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Pending Approval</p>
                <p className="text-xs text-orange-600 mt-1">Requires action</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="space-y-6 max-w-6xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-5">
              <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                System Alerts & Notifications
              </h2>
              
              <div className="flex gap-2 mb-5 flex-wrap">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm">
                  All Alerts
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold text-sm">
                  Critical
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold text-sm">
                  Warnings
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold text-sm">
                  Info
                </button>
              </div>

              <div className="space-y-3">
                {recentAlerts.map(alert => (
                  <div key={alert.id} className={`rounded-lg p-4 border-l-4 ${
                    alert.severity === 'high' ? 'bg-red-50 border-red-500' :
                    alert.severity === 'medium' ? 'bg-orange-50 border-orange-500' :
                    'bg-yellow-50 border-yellow-500'
                  }`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="font-bold text-gray-900 text-base">Machine {alert.machine}</span>
                          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            alert.severity === 'high' ? 'bg-red-200 text-red-800' :
                            alert.severity === 'medium' ? 'bg-orange-200 text-orange-800' :
                            'bg-yellow-200 text-yellow-800'
                          }`}>
                            {alert.type}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                            alert.severity === 'high' ? 'bg-red-300 text-red-900' :
                            alert.severity === 'medium' ? 'bg-orange-300 text-orange-900' :
                            'bg-yellow-300 text-yellow-900'
                          }`}>
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-3">{alert.message}</p>
                        <div className="flex gap-2 flex-wrap">
                          <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-semibold">
                            View Details
                          </button>
                          <button className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-xs font-semibold">
                            Acknowledge
                          </button>
                          <button className="px-3 py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-xs font-semibold">
                            Dismiss
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <Clock className="w-4 h-4 text-gray-400 inline mb-1" />
                        <p className="text-xs text-gray-500 whitespace-nowrap">{alert.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alert Summary */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-red-500">
                <div className="flex items-center justify-between mb-2">
                  <AlertCircle className="w-8 h-8 text-red-600" />
                  <span className="text-2xl font-bold text-red-900">1</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Critical Alerts</p>
                <p className="text-xs text-red-600 mt-1">Requires immediate action</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-orange-500">
                <div className="flex items-center justify-between mb-2">
                  <AlertCircle className="w-8 h-8 text-orange-600" />
                  <span className="text-2xl font-bold text-orange-900">2</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Warnings</p>
                <p className="text-xs text-orange-600 mt-1">Needs attention soon</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-2">
                  <AlertCircle className="w-8 h-8 text-yellow-600" />
                  <span className="text-2xl font-bold text-yellow-900">1</span>
                </div>
                <p className="text-sm text-gray-600 font-semibold">Info</p>
                <p className="text-xs text-yellow-600 mt-1">For your information</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Machine Detail Modal */}
      {/* Machine Detail Modal */}
      {selectedMachine && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedMachine(null)}>
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-green-600 text-white p-5 rounded-t-xl z-10">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold">{selectedMachine.name}</h2>
                  <p className="text-blue-100 mt-1 text-sm">ID: {selectedMachine.id} • {selectedMachine.chc}</p>
                </div>
                <button onClick={() => setSelectedMachine(null)} className="text-white hover:text-gray-200 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {/* Status Card */}
              <div className={`rounded-lg p-4 border-2 ${getStatusColor(selectedMachine.status)}`}>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-xs font-semibold mb-1 text-gray-600">Current Status</p>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedMachine.status)}
                      <span className="text-lg font-bold">{selectedMachine.status.replace(/_/g, ' ')}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold mb-1 text-gray-600">Utilization Score</p>
                    <p className="text-2xl font-bold">{selectedMachine.utilizationMonth}h</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-300">
                  <p className="font-semibold text-gray-800 text-sm">{selectedMachine.currentJob}</p>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                  <p className="text-xs text-gray-600 mb-1">Today</p>
                  <p className="text-xl font-bold text-blue-900">{selectedMachine.utilizationToday}h</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3 border border-green-200">
                  <p className="text-xs text-gray-600 mb-1">This Week</p>
                  <p className="text-xl font-bold text-green-900">{selectedMachine.utilizationWeek}h</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
                  <p className="text-xs text-gray-600 mb-1">Area Covered</p>
                  <p className="text-xl font-bold text-purple-900">{selectedMachine.areaCovered} ac</p>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3 border border-orange-200">
                  <p className="text-xs text-gray-600 mb-1">Jobs Done</p>
                  <p className="text-xl font-bold text-orange-900">{selectedMachine.jobsCompleted}</p>
                </div>
              </div>

              {/* Detailed Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-bold text-blue-900 mb-3 text-base">Machine Details</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location</span>
                      <span className="font-semibold text-gray-900 text-right">{selectedMachine.district}, {selectedMachine.state}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">CHC</span>
                      <span className="font-semibold text-gray-900 text-right">{selectedMachine.chc}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Operator</span>
                      <span className="font-semibold text-gray-900 text-right">{selectedMachine.operator}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Farmer</span>
                      <span className="font-semibold text-gray-900 text-right">{selectedMachine.farmerName}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="font-bold text-blue-900 mb-3 text-base">System Health</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1 text-sm">
                        <span className="text-gray-600">Battery Level</span>
                        <span className="font-semibold text-gray-900">{selectedMachine.battery}%</span>
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-2">
                        <div className={`h-2 rounded-full ${selectedMachine.battery > 50 ? 'bg-green-500' : selectedMachine.battery > 20 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${selectedMachine.battery}%`}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1 text-sm">
                        <span className="text-gray-600">Fuel Level</span>
                        <span className="font-semibold text-gray-900">{selectedMachine.fuelLevel}%</span>
                      </div>
                      <div className="w-full bg-gray-300 rounded-full h-2">
                        <div className={`h-2 rounded-full ${selectedMachine.fuelLevel > 50 ? 'bg-green-500' : selectedMachine.fuelLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{width: `${selectedMachine.fuelLevel}%`}}></div>
                      </div>
                    </div>
                    <div className="pt-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Last Service</span>
                        <span className="font-semibold text-gray-900">{selectedMachine.lastMaintenance}</span>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-gray-600">Next Service</span>
                        <span className="font-semibold text-green-700">{selectedMachine.nextMaintenance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Utilization Chart Placeholder */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="font-bold text-blue-900 mb-3 text-base">30-Day Utilization Trend</h3>
                <div className="bg-white rounded-lg p-4 h-48 flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <BarChart3 className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">Historical utilization chart</p>
                    <p className="text-xs text-gray-400 mt-1">Daily usage patterns and trends</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
                <button className="flex-1 min-w-[150px] px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2 text-sm">
                  <Download className="w-4 h-4" />
                  Export Report
                </button>
                <button className="flex-1 min-w-[150px] px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2 text-sm">
                  <MapPin className="w-4 h-4" />
                  Track on Map
                </button>
                <button className="flex-1 min-w-[150px] px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold flex items-center justify-center gap-2 text-sm">
                  <Wrench className="w-4 h-4" />
                  Schedule Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-green-800 text-white py-6 mt-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="font-semibold">© 2025 Department of Agriculture & Farmers Welfare</p>
              <p className="text-sm text-blue-200 mt-1">Crop Residue Management - Digital Monitoring Platform</p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-blue-200 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Help & Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;