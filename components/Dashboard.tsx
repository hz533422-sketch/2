import React from 'react';
import { ProjectStats, Alert, Task, RiskLevel } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from 'recharts';
import { AlertCircle, CheckCircle2, Clock, Activity, Box, Camera, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  stats: ProjectStats;
  recentAlerts: Alert[];
  tasks: Task[];
  onViewDetails: (alert: Alert) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, recentAlerts, tasks, onViewDetails }) => {
  
  // Mock data for charts
  const progressData = [
    { name: 'W1', planned: 10, actual: 10 },
    { name: 'W2', planned: 25, actual: 24 },
    { name: 'W3', planned: 40, actual: 38 },
    { name: 'W4', planned: 55, actual: 42 }, // Delayed
    { name: 'W5', planned: 70, actual: 48 },
  ];

  const resourceData = [
    { name: 'Manpower', used: 85, available: 100 },
    { name: 'Concrete', used: 60, available: 100 },
    { name: 'Steel', used: 45, available: 100 },
    { name: 'Machinery', used: 90, available: 100 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">总工期剩余</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">{stats.daysRemaining} <span className="text-sm font-normal text-slate-400">天</span></h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <Clock size={20} />
            </div>
          </div>
          <div className="mt-4 w-full bg-slate-100 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">总体进度</p>
              <h3 className="text-3xl font-bold text-emerald-600 mt-1">{stats.totalProgress}%</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
              <Activity size={20} />
            </div>
          </div>
          <p className="text-sm text-red-500 mt-2 font-medium flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500"></span>
            滞后 3.5% (2天)
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">活跃风险</p>
              <h3 className="text-3xl font-bold text-amber-500 mt-1">{stats.activeRisks}</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">其中 1 个高风险</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">安全评分</p>
              <h3 className="text-3xl font-bold text-slate-800 mt-1">{stats.safetyScore}</h3>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">过去 30 天无事故</p>
        </div>
      </div>

      {/* Main Visual: Digital Twin & Progress Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
        {/* Digital Twin Placeholder */}
        <div className="lg:col-span-2 bg-slate-900 rounded-xl overflow-hidden shadow-lg relative group">
          <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white border border-white/10 flex items-center gap-2">
            <Box size={14} className="text-blue-400" />
            <span>Digital Twin Live View</span>
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          
          {/* Simplified Schematic Visualization */}
          <div className="w-full h-full relative flex items-center justify-center bg-[url('https://picsum.photos/1200/800?grayscale&blur=2')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
            
            {/* Interactive Hotspots */}
            <div className="relative w-3/4 h-3/4 border-2 border-blue-500/30 rounded-lg bg-blue-900/10 backdrop-blur-sm transform rotate-x-12 perspective-1000 transition-transform duration-500 group-hover:scale-105">
               {/* Floor 1 */}
               <div className="absolute bottom-0 left-0 w-full h-1/3 border-t border-blue-400/50 bg-blue-600/20 flex items-center justify-center group/floor">
                  <span className="text-blue-200 text-xs font-mono">Floor 1 - Construction (85%)</span>
                  <div className="absolute -top-3 -right-3">
                     <div className="relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 cursor-pointer" title="Risk: Material Delay"></span>
                     </div>
                  </div>
               </div>
               {/* Floor 2 */}
               <div className="absolute bottom-1/3 left-0 w-full h-1/3 border-t border-blue-400/50 bg-slate-700/30 flex items-center justify-center">
                  <span className="text-slate-400 text-xs font-mono">Floor 2 - Planned</span>
               </div>
               {/* Crane */}
               <div className="absolute -right-20 bottom-0 w-4 h-full bg-yellow-500/80 flex flex-col items-center">
                   <div className="w-20 h-1 bg-yellow-500 absolute top-10 right-0"></div>
                   <span className="mt-auto mb-2 text-[10px] text-black font-bold rotate-90">CRANE-01</span>
               </div>
            </div>
            
            <div className="absolute bottom-6 right-6 flex gap-2">
                <button className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded backdrop-blur flex items-center gap-2">
                    <Camera size={14} /> AI Vision
                </button>
                <button className="bg-blue-600/80 hover:bg-blue-600 text-white text-xs px-3 py-1.5 rounded backdrop-blur">
                    View 3D Model
                </button>
            </div>
          </div>
        </div>

        {/* Charts Side Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col">
            <div className="p-4 border-b border-slate-100">
                <h3 className="font-semibold text-slate-800">进度趋势 (S-Curve)</h3>
            </div>
            <div className="flex-1 p-4 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={progressData}>
                        <defs>
                            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorPlanned" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <Tooltip />
                        <Area type="monotone" dataKey="planned" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPlanned)" strokeWidth={2} />
                        <Area type="monotone" dataKey="actual" stroke="#ef4444" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
             <div className="p-4 border-t border-slate-100 h-1/2">
                <h3 className="font-semibold text-slate-800 mb-4">资源投入</h3>
                <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={resourceData} layout="vertical">
                         <XAxis type="number" hide />
                         <YAxis dataKey="name" type="category" width={70} fontSize={10} tickLine={false} axisLine={false} />
                         <Tooltip cursor={{fill: 'transparent'}} />
                         <Bar dataKey="used" fill="#64748b" radius={[0, 4, 4, 0]} barSize={12} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <AlertTriangle className="text-amber-500" size={18} />
                最新智能预警
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">查看全部</button>
        </div>
        <div className="divide-y divide-slate-100">
            {recentAlerts.map(alert => (
                <div key={alert.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start gap-4">
                    <div className={`mt-1 p-2 rounded-lg flex-shrink-0 ${
                        alert.level === RiskLevel.HIGH ? 'bg-red-100 text-red-600' : 
                        alert.level === RiskLevel.MEDIUM ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                        <AlertCircle size={18} />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h4 className="text-sm font-semibold text-slate-800">{alert.title}</h4>
                            <span className="text-xs text-slate-400">{alert.timestamp}</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-1 line-clamp-1">{alert.description}</p>
                        <div className="flex gap-2 mt-2">
                             <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-slate-100 text-slate-500 rounded">{alert.source.replace('_', ' ')}</span>
                             <button onClick={() => onViewDetails(alert)} className="text-[10px] font-medium text-blue-600 hover:underline">AI 分析 & 建议 &rarr;</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;