import React, { useState } from 'react';
import { Task } from '../types';
import { generateScheduleOptimization } from '../services/geminiService';
import { PlayCircle, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface SmartScheduleProps {
  tasks: Task[];
}

const SmartSchedule: React.FC<SmartScheduleProps> = ({ tasks }) => {
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleOptimize = async () => {
    setIsAnalyzing(true);
    setAiSuggestion(null);
    const result = await generateScheduleOptimization(tasks);
    setAiSuggestion(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 animate-fade-in">
      {/* Left: Gantt / Task List */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <PlayCircle size={18} className="text-blue-600"/>
                当前施工计划 (WBS)
            </h3>
            <div className="flex gap-2">
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded border border-blue-100">BIM 联动已开启</span>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
             {/* Header */}
             <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
                <div className="col-span-5">Task Name</div>
                <div className="col-span-3">Duration</div>
                <div className="col-span-2">Progress</div>
                <div className="col-span-2 text-right">Status</div>
             </div>

             <div className="space-y-3">
                {tasks.map((task) => (
                    <div key={task.id} className="group border border-slate-100 rounded-lg p-3 hover:shadow-md transition-all bg-white hover:border-blue-200">
                        <div className="grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-5">
                                <div className="font-medium text-slate-800 text-sm">{task.name}</div>
                                <div className="text-xs text-slate-400 mt-0.5">{task.assignedTo}</div>
                            </div>
                            <div className="col-span-3 text-xs text-slate-500 flex flex-col">
                                <span>{task.startDate}</span>
                                <span className="text-slate-300 mx-1">↓</span>
                                <span>{task.endDate}</span>
                            </div>
                            <div className="col-span-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full ${
                                                task.status === 'completed' ? 'bg-emerald-500' :
                                                task.status === 'delayed' ? 'bg-red-500' : 
                                                task.status === 'in-progress' ? 'bg-blue-500' : 'bg-slate-300'
                                            }`}
                                            style={{ width: `${task.progress}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-xs font-medium text-slate-600">{task.progress}%</span>
                                </div>
                            </div>
                            <div className="col-span-2 text-right">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                                     task.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                                     task.status === 'delayed' ? 'bg-red-100 text-red-700' : 
                                     task.status === 'in-progress' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {task.status}
                                </span>
                            </div>
                        </div>
                        {/* Dependencies Visualization (Simplified) */}
                        {task.dependencies && (
                            <div className="mt-2 pl-2 border-l-2 border-slate-200 text-xs text-slate-400 flex items-center gap-1">
                                <div className="w-2 h-px bg-slate-200"></div>
                                Dependent on: {tasks.find(t => t.id === task.dependencies![0])?.name}
                            </div>
                        )}
                    </div>
                ))}
             </div>
        </div>
      </div>

      {/* Right: AI Optimization Panel */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="text-yellow-300 animate-pulse" size={20} />
                    <h3 className="font-bold text-lg">AI 智能排程助手</h3>
                </div>
                <p className="text-indigo-100 text-sm mb-6">
                    Deep learning algorithms analyze historical data and current status to optimize resource allocation and recover lost time.
                </p>
                <button 
                    onClick={handleOptimize}
                    disabled={isAnalyzing}
                    className="w-full bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-medium py-2 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isAnalyzing ? (
                        <>
                            <RefreshCw className="animate-spin" size={16} /> Computing...
                        </>
                    ) : (
                        'Generate Optimization Plan'
                    )}
                </button>
            </div>
            
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/20 rounded-full blur-xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        {/* AI Output Area */}
        {aiSuggestion && (
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 p-6 overflow-y-auto animate-fade-in">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    Optimization Report
                </h4>
                <div className="prose prose-sm prose-slate max-w-none">
                    <ReactMarkdown>{aiSuggestion}</ReactMarkdown>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                    <button className="flex-1 py-2 text-xs font-medium bg-slate-100 text-slate-600 rounded hover:bg-slate-200">Dismiss</button>
                    <button className="flex-1 py-2 text-xs font-medium bg-indigo-50 text-indigo-600 rounded hover:bg-indigo-100">Apply Changes</button>
                </div>
            </div>
        )}

        {!aiSuggestion && !isAnalyzing && (
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col items-center justify-center text-center text-slate-400 border-dashed">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                    <Sparkles size={20} className="text-slate-300" />
                </div>
                <p className="text-sm">Click the button above to generate AI suggestions for the current schedule.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SmartSchedule;