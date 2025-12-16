import React from 'react';
import { IOT_DEVICES } from '../constants';
import { Video, Activity, Wifi, Thermometer, Wind } from 'lucide-react';

const IoTMonitor: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Camera Matrix */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Video size={20} className="text-blue-500"/>
                        AI 视觉感知 (Site Vision)
                    </h3>
                    <div className="flex gap-2">
                         <span className="flex items-center gap-1 text-[10px] bg-red-100 text-red-600 px-2 py-1 rounded font-bold animate-pulse">
                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                            LIVE
                         </span>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((cam) => (
                        <div key={cam} className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden group">
                             <img 
                                src={`https://picsum.photos/400/225?random=${cam}&grayscale`} 
                                alt={`Cam ${cam}`} 
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                             />
                             <div className="absolute top-2 left-2 bg-black/50 backdrop-blur px-2 py-0.5 rounded text-[10px] text-white font-mono">
                                CAM_0{cam}
                             </div>
                             {cam === 1 && (
                                 <div className="absolute bottom-2 left-2 right-2 bg-red-500/80 backdrop-blur px-2 py-1 rounded text-[10px] text-white flex items-center justify-between">
                                     <span>Alert: Missing Helmet Detected</span>
                                     <span className="font-bold">98% Conf.</span>
                                 </div>
                             )}
                             {cam === 2 && (
                                 <div className="absolute border-2 border-green-400 top-1/4 left-1/4 w-1/4 h-1/4 rounded-sm flex items-start justify-center">
                                     <span className="bg-green-400 text-black text-[8px] px-1 font-bold -mt-3">Work Completed</span>
                                 </div>
                             )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Sensor Data Stream */}
            <div className="space-y-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Activity size={20} className="text-indigo-500"/>
                        设备状态 IoT Status
                    </h3>
                    <div className="space-y-4">
                        {IOT_DEVICES.map((device) => (
                            <div key={device.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${device.status === 'online' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                                        <Wifi size={16} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-slate-800">{device.name}</div>
                                        <div className="text-xs text-slate-500">{device.location}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                     {device.value && (
                                         <div className="font-mono font-bold text-slate-700">
                                            {device.value} <span className="text-[10px] text-slate-400">{device.unit}</span>
                                         </div>
                                     )}
                                     <div className={`text-[10px] capitalize ${device.status === 'online' ? 'text-green-600' : 'text-amber-600'}`}>
                                         {device.status}
                                     </div>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>

                 <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl shadow-lg text-white">
                     <div className="flex justify-between items-start mb-4">
                         <h3 className="font-bold text-sm text-slate-300">环境监测 Environment</h3>
                         <span className="text-xs bg-slate-700 px-2 py-0.5 rounded">Zone A</span>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                         <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                             <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                                 <Thermometer size={14} /> Temp
                             </div>
                             <div className="text-2xl font-bold">24°C</div>
                         </div>
                         <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                             <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                                 <Wind size={14} /> Wind
                             </div>
                             <div className="text-2xl font-bold">3.2<span className="text-sm font-normal text-slate-400 ml-1">m/s</span></div>
                         </div>
                     </div>
                     <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center gap-2">
                         <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                         Conditions suitable for concrete pouring
                     </div>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default IoTMonitor;