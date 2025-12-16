export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Task {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: 'completed' | 'in-progress' | 'delayed' | 'planned';
  assignedTo: string;
  dependencies?: string[];
  riskLevel?: RiskLevel;
}

export interface IoTDevice {
  id: string;
  name: string;
  type: 'camera' | 'sensor' | 'drone';
  location: string;
  status: 'online' | 'offline' | 'warning';
  lastUpdate: string;
  value?: string | number;
  unit?: string;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  level: RiskLevel;
  source: 'AI_VISION' | 'IOT_SENSOR' | 'MANUAL' | 'PREDICTION';
  status: 'open' | 'investigating' | 'resolved';
  aiAnalysis?: string; // Analysis from Gemini
}

export interface ProjectStats {
  totalProgress: number;
  daysRemaining: number;
  activeRisks: number;
  safetyScore: number; // 0-100
  budgetUsed: number; // Percentage
}

export type ViewState = 'dashboard' | 'schedule' | 'iot' | 'risks' | 'reports';