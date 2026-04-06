import React from 'react';
import { DataCenter, DataHall } from '../types';
import { LayoutGrid, AlertTriangle, CheckCircle2, Cpu, Zap } from 'lucide-react';

interface DataHallDrilldownProps {
  dataCenter: DataCenter;
}

export const DataHallDrilldown: React.FC<DataHallDrilldownProps> = ({ dataCenter }) => {
  if (!dataCenter.halls || dataCenter.halls.length === 0) return null;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-purple-500/20 p-2 rounded-lg border border-purple-500/30">
            <LayoutGrid className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Data Hall Drilldown</h3>
            <p className="text-xs text-slate-400">Internal Facility Breakdown: {dataCenter.name}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dataCenter.halls.map(hall => (
          <div key={hall.id} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl space-y-3 hover:border-purple-500/30 transition-all group">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                {hall.status === 'Healthy' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                )}
                <h4 className="text-sm font-bold text-white group-hover:text-purple-400 transition-colors">{hall.name}</h4>
              </div>
              {hall.isAIHall && (
                <Cpu className="w-3 h-3 text-amber-400" />
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                <span>Utilization</span>
                <span className="text-slate-300">{(hall.utilization * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${hall.status === 'Healthy' ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  style={{ width: `${hall.utilization * 100}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <div>
                <p className="text-[8px] text-slate-500 uppercase font-bold">PUE</p>
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-indigo-400" />
                  <span className="text-xs font-bold text-white">{hall.pue.toFixed(3)}</span>
                </div>
              </div>
              <div>
                <p className="text-[8px] text-slate-500 uppercase font-bold">IT Load</p>
                <p className="text-xs font-bold text-white">{hall.itLoad} MW</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
