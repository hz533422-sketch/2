import { Alert, IoTDevice, ProjectStats, RiskLevel, Task } from "./types";

export const INITIAL_STATS: ProjectStats = {
  totalProgress: 42,
  daysRemaining: 185,
  activeRisks: 3,
  safetyScore: 94,
  budgetUsed: 38
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    name: '基坑开挖与支护',
    startDate: '2023-10-01',
    endDate: '2023-11-15',
    progress: 100,
    status: 'completed',
    assignedTo: '施工一队'
  },
  {
    id: 't2',
    name: '地下室底板浇筑',
    startDate: '2023-11-16',
    endDate: '2023-12-05',
    progress: 100,
    status: 'completed',
    assignedTo: '混凝土班组'
  },
  {
    id: 't3',
    name: '主体结构-1F施工',
    startDate: '2023-12-06',
    endDate: '2023-12-25',
    progress: 85,
    status: 'in-progress',
    assignedTo: '木工班组/钢筋班组'
  },
  {
    id: 't4',
    name: '主体结构-2F施工',
    startDate: '2023-12-26',
    endDate: '2024-01-15',
    progress: 0,
    status: 'planned',
    assignedTo: '木工班组/钢筋班组',
    dependencies: ['t3']
  },
  {
    id: 't5',
    name: '二次结构砌筑',
    startDate: '2024-01-10',
    endDate: '2024-02-28',
    progress: 0,
    status: 'delayed', // Simulation
    assignedTo: '砌筑班组',
    riskLevel: RiskLevel.MEDIUM
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'a1',
    title: '钢筋绑扎进度滞后',
    description: 'AI视觉识别显示1F东区钢筋绑扎完成度仅60%，低于计划的85%。预计延误工期2天。',
    timestamp: '2023-12-20 09:30',
    level: RiskLevel.HIGH,
    source: 'AI_VISION',
    status: 'open'
  },
  {
    id: 'a2',
    title: '塔吊风速预警',
    description: '3号塔吊传感器检测到瞬间风速达到12m/s，建议暂停高空作业。',
    timestamp: '2023-12-20 10:15',
    level: RiskLevel.MEDIUM,
    source: 'IOT_SENSOR',
    status: 'open'
  },
  {
    id: 'a3',
    title: '混凝土养护温度异常',
    description: '2区养护室温度低于5℃，可能影响强度增长。',
    timestamp: '2023-12-19 18:00',
    level: RiskLevel.LOW,
    source: 'IOT_SENSOR',
    status: 'resolved'
  }
];

export const IOT_DEVICES: IoTDevice[] = [
  {
    id: 'dev1',
    name: '塔吊 #1 摄像头',
    type: 'camera',
    location: 'Tower Crane 1',
    status: 'online',
    lastUpdate: 'Just now'
  },
  {
    id: 'dev2',
    name: '环境监测站 A',
    type: 'sensor',
    location: 'North Gate',
    status: 'online',
    lastUpdate: '1 min ago',
    value: 65,
    unit: 'dB'
  },
  {
    id: 'dev3',
    name: '环境监测站 B',
    type: 'sensor',
    location: 'West Zone',
    status: 'warning',
    lastUpdate: '5 mins ago',
    value: 88, // PM2.5
    unit: 'µg/m³'
  }
];