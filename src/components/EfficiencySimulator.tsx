import React, { useState } from 'react';
import { Sliders, Zap, Thermometer, Wind } from 'lucide-react';

export const EfficiencySimulator: React.FC = () => {
  const [itLoad, setItLoad] = useState(100);
  const [coolingEfficiency, setCoolingEfficiency] = useState(0.85); // kW/kW
  
  const calculatedPue = (1 + (1 - coolingEfficiency)).toFixed(3);
  const totalPower = (itLoad * parseFloat(calculatedPue)).toFixed(1);

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Sliders className="w-5 h-5 text-purple-400" />
          Mechanical Sandbox
        </h3>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-xs font-bold text-slate-400 uppercase">IT Load (MW)</label>
            <span className="text-xs font-bold text-indigo-400">{itLoad} MW</span>
          </div>
          <input 
            type="range" min="1" max="500" 
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            value={itLoad}
            onChange={e => setItLoad(parseInt(e.target.value))}
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Cooling COP (Efficiency)</label>
            <span className="text-xs font-bold text-emerald-400">{(coolingEfficiency * 100).toFixed(0)}%</span>
          </div>
          <input 
            type="range" min="0.1" max="0.99" step="0.01"
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            value={coolingEfficiency}
            onChange={e => setCoolingEfficiency(parseFloat(e.target.value))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/50">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Simulated PUE</p>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-emerald-400" />
              <span className="text-xl font-black text-white">{calculatedPue}</span>
            </div>
          </div>
          <div className="bg-slate-950/50 p-3 rounded-xl border border-slate-800/50">
            <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Total Grid Draw</p>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-xl font-black text-white">{totalPower} MW</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
