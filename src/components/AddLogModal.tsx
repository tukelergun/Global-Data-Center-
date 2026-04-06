import React, { useState } from 'react';
import { X, Plus, Info } from 'lucide-react';
import { DataCenter } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AddLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (log: Omit<DataCenter, 'id'>) => void;
}

export const AddLogModal: React.FC<AddLogModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState<Partial<DataCenter>>({
    name: '',
    location: '',
    coolingSystem: 'All Air (Free Cooling)',
    coolingCircuit: 'None',
    totalPower: 10,
    itLoad: 8,
    pue: 1.25,
    wue: 0.5,
    cue: 0.4,
    upsSystem: 'Static UPS (Li-Ion)',
    maxRackDensity: 15,
    itLoadPerSqM: 1.5,
    deployRate: 80,
    gridCapacity: 12,
    tierLevel: 3,
    costFactor: 3,
    designTemp: 24,
    designHumidity: 50,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData as Omit<DataCenter, 'id'>);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
        >
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <div>
              <h2 className="text-xl font-bold text-white">Add Facility Log</h2>
              <p className="text-sm text-slate-400">Manual entry for mechanical performance tracking</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                  <Info className="w-3 h-3" />
                  General Information
                </h3>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Facility Name</label>
                  <input 
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Location</label>
                  <input 
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                  <Activity className="w-3 h-3" />
                  Efficiency Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">PUE</label>
                    <input 
                      type="number" step="0.001"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                      value={formData.pue}
                      onChange={e => setFormData({...formData, pue: parseFloat(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Total Power (MW)</label>
                    <input 
                      type="number" step="0.1"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                      value={formData.totalPower}
                      onChange={e => setFormData({...formData, totalPower: parseFloat(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
              <button 
                type="button"
                onClick={onClose}
                className="px-6 py-2 rounded-lg text-sm font-bold text-slate-400 hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Facility
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const Activity = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);
