import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  CalendarDays, 
  AlertTriangle, 
  Radio, 
  FileText, 
  Settings,
  HardHat
} from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onViewChange, children }) => {
  
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        currentView === view
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-2xl z-20">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-blue-600 p-2 rounded-lg">
            <HardHat size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">智筑进度</h1>
            <p className="text-xs text-slate-400">SmartBuild AI</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-2 px-4">
            Management
          </div>
          <NavItem view="dashboard" icon={LayoutDashboard} label="项目看板" />
          <NavItem view="schedule" icon={CalendarDays} label="智能计划" />
          <NavItem view="risks" icon={AlertTriangle} label="风险预警" />
          
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6 px-4">
            Site Monitor
          </div>
          <NavItem view="iot" icon={Radio} label="IoT 监控" />
          <NavItem view="reports" icon={FileText} label="数据报表" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white w-full transition-colors">
            <Settings size={20} />
            <span>设置</span>
          </button>
          <div className="mt-4 flex items-center gap-3 px-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-emerald-400 flex items-center justify-center font-bold text-xs text-slate-900">
              PM
            </div>
            <div className="text-sm">
              <p className="text-white font-medium">张经理</p>
              <p className="text-slate-500 text-xs">项目负责人</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white shadow-sm border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <h2 className="text-xl font-bold text-slate-800">
            {currentView === 'dashboard' && '项目总览 Dashboard'}
            {currentView === 'schedule' && '智能施工计划 Smart Schedule'}
            {currentView === 'risks' && '偏差预警与纠偏 Risk Center'}
            {currentView === 'iot' && 'IoT 与视觉感知 Real-time Monitor'}
            {currentView === 'reports' && 'AI 数据沉淀 Reports'}
          </h2>
          <div className="flex items-center gap-4">
             <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
                系统运行正常
             </span>
             <span className="text-sm text-slate-500">
                {new Date().toLocaleDateString('zh-CN')}
             </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-slate-50 p-6 md:p-8">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
