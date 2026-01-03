import type { LucideIcon } from 'lucide-react';

export type WaitTime = {
  id: string;
  department: string;
  time: number;
  patients: number;
  confidence: 'High' | 'Medium' | 'Low';
  icon: keyof typeof import('lucide-react');
};

export type Resource = {
  id: string;
  name: string;
  availability: number;
  status: 'Sufficient' | 'Low' | 'Critical';
  icon: keyof typeof import('lucide-react');
};

export type HistoricalData = {
  waitTimes: {
    name: string;
    'OPD': number;
    'Diagnostics': number;
    'Emergency': number;
    'Orthopedics': number;
  }[];
  peakHours: {
    hour: string;
    patients: number;
  }[];
};
