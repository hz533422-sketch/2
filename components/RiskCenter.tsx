import React, { useState } from 'react';
import { Alert, Task } from '../types';
import { analyzeRiskWithAI } from '../services/geminiService';
import { AlertOctagon, X, MessageSquare, ArrowRight, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface RiskCenterProps {
  alerts: Alert[];
  tasks: Task[];
}

const RiskCenter: React.FC<RiskCenterProps> = ({ alerts, tasks }) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleAlertClick = async (alert: Alert) => {
    setSelectedAlert(alert);
    setAiAnalysis('');
    
    // Check if we already have analysis (simulated for now, would store in state/db)
    if (alert.aiAnalysis) {
        setAiAnalysis(alert.aiAnalysis);
    } else {
        setLoading(true);
        const analysis = await analyzeRiskWithAI(alert, tasks);
        setAiAnalysis(analysis);
        setLoading(false);
    }
  };

  const closeDetail = () => {
    setSelectedAlert(null);
    setAiAnalysis('');
  };

  return (
    <div className="h-full flex relative gap-6 animate-fade-in">
      {/* Risk List */}
      <div className={`flex-1 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col transition-all ${selectedAlert ? 'w-1/3 flex-none hidden md:flex' : 'w-full'}`}>
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 rounded-t-xl">
            <h3 className="font-bold text-slate-800">偏差预警列表 Risk Alerts</h3>
        </div>
        <div className="divide-y divide-slate-100 overflow-y-auto">
            {alerts.map((alert) => (
                <div 
                    key={alert.id} 
                    onClick={() => handleAlertClick(alert)}
                    className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors group ${selectedAlert?.id === alert.id ? 'bg-blue-50/50 border-l-4 border-blue-500 pl-3' : 'border-l-4 border-transparent'}`}
                >
                    <div className="flex justify-between items-start mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            alert.level === 'HIGH' || alert.level === 'CRITICAL' ? 'bg-red-100 text-red-600' :
                            alert.level === 'MEDIUM' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                            {alert.level}
                        </span>
                        <span className="text-xs text-slate-400">{alert.timestamp}</span>
                    </div>
                    <h4 className="font-semibold text-slate-800 text-sm mb-1">{alert.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{alert.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                         <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            SOURCE: {alert.source}
                         </span>
                         <ArrowRight size={14} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Detail View (Overlay on mobile, Split on desktop) */}
      {selectedAlert && (
          <div className="flex-1 md:flex-auto bg-white rounded-xl shadow-lg border border-slate-100 flex flex-col absolute md:static inset-0 z-10 md:z-0">
             <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/30">
                 <div>
                     <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <AlertOctagon className={
                            selectedAlert.level === 'HIGH' ? 'text-red-500' : 'text-amber-500'
                        } />
                        {selectedAlert.title}
                     </h2>
                     <p className="text-sm text-slate-500 mt-2">{selectedAlert.description}</p>
                 </div>
                 <button onClick={closeDetail} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
                     <X size={20} />
                 </button>
             </div>

             <div className="flex-1 p-6 overflow-y-auto">
                 <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="text-blue-800 font-bold mb-4 flex items-center gap-2">
                        <MessageSquare size={18} />
                        AI 智能分析与建议
                    </h3>
                    
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12 text-blue-400">
                            <Loader2 size={32} className="animate-spin mb-3" />
                            <p className="text-sm font-medium">Gemini is analyzing site data and creating a mitigation plan...</p>
                        </div>
                    ) : (
                        <div className="prose prose-sm prose-blue max-w-none">
                            <ReactMarkdown>{aiAnalysis}</ReactMarkdown>
                        </div>
                    )}
                 </div>

                 <div className="mt-8">
                     <h3 className="font-bold text-slate-800 mb-4">执行闭环 Action Items</h3>
                     <div className="space-y-3">
                         <div className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:border-blue-200 transition-colors cursor-pointer">
                             <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                             <span className="text-sm text-slate-700">Assign Material Coordinator (Auto-generated)</span>
                         </div>
                         <div className="flex items-center gap-3 p-3 border border-slate-100 rounded-lg hover:border-blue-200 transition-colors cursor-pointer">
                             <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                             <span className="text-sm text-slate-700">Adjust Schedule for Task #3</span>
                         </div>
                         <button className="text-sm text-blue-600 font-medium pl-8 hover:underline">+ Add Manual Task</button>
                     </div>
                 </div>
             </div>
             
             <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/30">
                 <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">Ignore Alert</button>
                 <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm">Create Work Order</button>
             </div>
          </div>
      )}

      {!selectedAlert && (
          <div className="hidden md:flex flex-1 md:flex-[2] bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-xl items-center justify-center text-slate-400">
              <div className="text-center">
                  <AlertOctagon size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Select a risk alert to view AI analysis and solutions</p>
              </div>
          </div>
      )}
    </div>
  );
};

export default RiskCenter;