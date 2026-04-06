import React from 'react';
import { DataCenter } from '../types';
import { Cpu, Thermometer, Droplets, Zap, ShieldCheck } from 'lucide-react';

interface AIInfrastructureViewProps {
  data: DataCenter[];
}

export const AIInfrastructureView: React.FC<AIInfrastructureViewProps> = ({ data }) => {
  const aiSites = data.filter(d => d.isAIReady || d.maxRackDensity > 30);

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/20 p-2 rounded-lg border border-amber-500/30">
            <Cpu className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">AI Infrastructure Fleet</h3>
            <p className="text-xs text-slate-400">High-Density & Liquid Cooled Facilities</p>
          </div>
        </div>
        <div className="flex gap-2">
           <span className="text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-1 rounded-full uppercase">
             {aiSites.length} AI-Ready Nodes
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {aiSites.map(dc => (
          <div key={dc.id} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl hover:border-amber-500/30 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors">{dc.name}</h4>
                <p className="text-[10px] text-slate-500">{dc.location}</p>
              </div>
              <div className="text-right">
                <div className="text-xs font-black text-amber-400 uppercase tracking-widest">{dc.maxRackDensity} kW/Rack</div>
                <div className="text-[8px] text-slate-500 font-bold">MAX DENSITY</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <p className="text-[8px] text-slate-500 uppercase font-bold mb-1">PUE</p>
                <div className="flex items-center gap-1">
                  <Zap className="w-3 h-3 text-indigo-400" />
                  <span className="text-xs font-bold text-white">{dc.pue.toFixed(3)}</span>
                </div>
              </div>
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <p className="text-[8px] text-slate-500 uppercase font-bold mb-1">Liquid %</p>
                <div className="flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-emerald-400" />
                  <span className="text-xs font-bold text-white">{((dc.liquidCoolingRatio || 0) * 100).toFixed(0)}%</span>
                </div>
              </div>
              <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                <p className="text-[8px] text-slate-500 uppercase font-bold mb-1">Chip Target</p>
                <div className="flex items-center gap-1">
                  <Thermometer className="w-3 h-3 text-rose-400" />
                  <span className="text-xs font-bold text-white">{dc.chipTempTarget || 65}°C</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
               <div className="flex items-center gap-1 text-[10px] text-slate-400">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" />
                  Tier {dc.tierLevel} AI Cluster
               </div>
               <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest">
                 View Pod Specs
               </button>
            </div>
          </div>
        ))}
      </div>
      
      {aiSites.length === 0 && (
        <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-xl">
           <Cpu className="w-12 h-12 text-slate-700 mx-auto mb-3" />
           <p className="text-sm text-slate-500">No AI-specific infrastructure detected in current fleet.</p>
           <button className="mt-4 text-xs font-bold text-indigo-400 uppercase tracking-widest hover:text-indigo-300">
             Simulate AI Cluster Deployment
           </button>
        </div>
      )}
    </div>
  );
};
