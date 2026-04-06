import React from 'react';
import { X, Database, Server, Cloud, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DataSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataSourceModal: React.FC<DataSourceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sources = [
    { name: 'BMS Integration', status: 'Connected', type: 'Live', icon: Server, color: 'text-emerald-400' },
    { name: 'Global Asset DB', status: 'Syncing', type: 'API', icon: Database, color: 'text-indigo-400' },
    { name: 'Edge Telemetry', status: 'Standby', type: 'MQTT', icon: Cloud, color: 'text-amber-400' },
    { name: 'Mechanical Logs', status: 'Active', type: 'Manual', icon: Cpu, color: 'text-purple-400' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Data Sources</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {sources.map((source, i) => (
            <div key={i} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-indigo-500/30 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2 bg-slate-900 rounded-lg ${source.color}`}>
                  <source.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{source.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{source.type}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full bg-slate-900 ${
                  source.status === 'Connected' ? 'text-emerald-400' : 'text-slate-400'
                }`}>
                  {source.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-slate-900/50 border-t border-slate-800">
           <p className="text-[10px] text-slate-500 leading-relaxed">
             Telemetry is aggregated via secure industrial gateways. All PUE and WUE calculations follow ISO/IEC 30134 standards.
           </p>
        </div>
      </motion.div>
    </div>
  );
};
