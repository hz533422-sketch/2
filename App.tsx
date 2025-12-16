import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SmartSchedule from './components/SmartSchedule';
import RiskCenter from './components/RiskCenter';
import IoTMonitor from './components/IoTMonitor';
import { ViewState, Alert } from './types';
import { INITIAL_STATS, INITIAL_TASKS, INITIAL_ALERTS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  
  // In a real app, these would come from an API/Context
  const [stats] = useState(INITIAL_STATS);
  const [tasks] = useState(INITIAL_TASKS);
  const [alerts] = useState(INITIAL_ALERTS);

  // Handle drilling down from dashboard to specific alerts
  const handleViewAlertDetails = (alert: Alert) => {
    setCurrentView('risks');
    // In a real router, we'd pass the ID in URL or state
    // Here we assume RiskCenter will handle list view first
    console.log("Navigating to risk:", alert.id);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            stats={stats} 
            recentAlerts={alerts} 
            tasks={tasks} 
            onViewDetails={handleViewAlertDetails} 
          />
        );
      case 'schedule':
        return <SmartSchedule tasks={tasks} />;
      case 'risks':
        return <RiskCenter alerts={alerts} tasks={tasks} />;
      case 'iot':
        return <IoTMonitor />;
      case 'reports':
        return (
            <div className="flex items-center justify-center h-full text-slate-400">
                <div className="text-center">
                    <p className="text-lg font-medium">Data Reports Module</p>
                    <p className="text-sm">Generates whitepapers and historical analysis.</p>
                </div>
            </div>
        );
      default:
        return <Dashboard stats={stats} recentAlerts={alerts} tasks={tasks} onViewDetails={handleViewAlertDetails} />;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;