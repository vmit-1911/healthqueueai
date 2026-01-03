import type { HistoricalData, Resource, WaitTime } from '@/lib/types';

export const waitTimes: Omit<WaitTime, 'icon'> & { icon: string }[] = [
  {
    id: 'opd',
    department: 'OPD',
    time: 25,
    patients: 18,
    confidence: 'High',
    icon: 'Stethoscope',
  },
  {
    id: 'diagnostics',
    department: 'Diagnostics',
    time: 45,
    patients: 12,
    confidence: 'Medium',
    icon: 'FlaskConical',
  },
  {
    id: 'emergency',
    department: 'Emergency',
    time: 10,
    patients: 8,
    confidence: 'High',
    icon: 'Siren',
  },
  {
    id: 'orthopedics',
    department: 'Orthopedics',
    time: 60,
    patients: 25,
    confidence: 'Low',
    icon: 'Bone',
  }
];

export const resources: Omit<Resource, 'icon'> & { icon: string }[] = [
  {
    id: 'beds',
    name: 'Beds',
    availability: 75,
    status: 'Sufficient',
    icon: 'Bed',
  },
  {
    id: 'doctors',
    name: 'Doctors',
    availability: 90,
    status: 'Sufficient',
    icon: 'User',
  },
  {
    id: 'scanners',
    name: 'MRI Scanners',
    availability: 40,
    status: 'Low',
    icon: 'Microscope',
  },
];

export const historicalData: HistoricalData = {
  waitTimes: [
    { name: 'Jan', 'OPD': 30, 'Diagnostics': 50, 'Emergency': 12, 'Orthopedics': 55 },
    { name: 'Feb', 'OPD': 28, 'Diagnostics': 45, 'Emergency': 10, 'Orthopedics': 50 },
    { name: 'Mar', 'OPD': 35, 'Diagnostics': 55, 'Emergency': 15, 'Orthopedics': 60 },
    { name: 'Apr', 'OPD': 40, 'Diagnostics': 60, 'Emergency': 18, 'Orthopedics': 65 },
    { name: 'May', 'OPD': 38, 'Diagnostics': 58, 'Emergency': 16, 'Orthopedics': 62 },
    { name: 'Jun', 'OPD': 42, 'Diagnostics': 62, 'Emergency': 20, 'Orthopedics': 70 },
  ],
  peakHours: [
    { hour: '8 AM', patients: 15 },
    { hour: '9 AM', patients: 25 },
    { hour: '10 AM', patients: 40 },
    { hour: '11 AM', patients: 55 },
    { hour: '12 PM', patients: 50 },
    { hour: '1 PM', patients: 45 },
    { hour: '2 PM', patients: 30 },
    { hour: '3 PM', patients: 20 },
    { hour: '4 PM', patients: 28 },
  ],
};

export const complexDataSummary = "Weekly analysis shows a 15% increase in OPD wait times during morning hours (9-11 AM) correlated with a 10% reduction in available doctors due to shift changes. Diagnostic imaging appointments are experiencing a 20-minute average delay, primarily caused by a bottleneck with Scanner B's maintenance schedule. Emergency room saturation has remained stable at 85% capacity. Orthopedics is seeing longer waits due to a seasonal increase in sports-related injuries, overwhelming the current staffing levels in the afternoons.";
