import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Thermometer, Zap } from 'lucide-react';

export const ThermalDynamicsChart: React.FC = () => {
  // Simulated data showing PUE vs Ambient Temperature
  const data = [
    { temp: 0, pue: 1.05, mode: 'Free Cooling' },
    { temp: 5, pue: 1.06, mode: 'Free Cooling' },
    { temp: 10, pue: 1.08, mode: 'Free Cooling' },
    { temp: 15, pue: 1.10, mode: 'Free Cooling' },
    { temp: 18, pue: 1.12, mode: 'Partial Free Cooling' },
    { temp: 20, pue: 1.18, mode: 'Mechanical Cooling' },
    { temp: 25, pue: 1.25, mode: 'Mechanical Cooling' },
    { temp: 30, pue: 1.35, mode: 'Mechanical Cooling' },
    { temp: 35, pue: 1.48, mode: 'Extreme Mechanical' },
    { temp: 40, pue: 1.65, mode: 'Extreme Mechanical' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-rose-500/20 p-2 rounded-lg border border-rose-500/30">
            <Thermometer className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Dynamic Efficiency Curve</h3>
            <p className="text-xs text-slate-400">PUE Sensitivity to Ambient Temperature</p>
          </div>
        </div>
        <div className="text-right">
           <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Simulation Engine</div>
           <div className="text-[8px] text-slate-500 font-bold">TMY3 DATASET</div>
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="temp" 
              stroke="#94a3b8" 
              fontSize={10} 
              tickFormatter={(val) => `${val}°C`}
              label={{ value: 'Outdoor Temp (°C)', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#64748b' }}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={10} 
              domain={[1, 1.8]}
              label={{ value: 'PUE', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#64748b' }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
              itemStyle={{ color: '#f1f5f9' }}
              labelFormatter={(val) => `Ambient: ${val}°C`}
            />
            <ReferenceLine x={18} stroke="#fbbf24" strokeDasharray="3 3" label={{ position: 'top', value: 'Cooling Switch', fill: '#fbbf24', fontSize: 10 }} />
            <Line 
              type="monotone" 
              dataKey="pue" 
              stroke="#6366f1" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#1e293b' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
         <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
               <div className="w-2 h-2 rounded-full bg-emerald-500" />
               <p className="text-[10px] font-bold text-slate-300 uppercase">Free Cooling Zone</p>
            </div>
            <p className="text-[9px] text-slate-500 leading-relaxed">
               Below 18°C, the facility uses outside air or water economizers, maintaining PUE &lt; 1.15.
            </p>
         </div>
         <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 mb-1">
               <div className="w-2 h-2 rounded-full bg-rose-500" />
               <p className="text-[10px] font-bold text-slate-300 uppercase">Mechanical Zone</p>
            </div>
            <p className="text-[9px] text-slate-500 leading-relaxed">
               Above 18°C, compressors engage. PUE increases linearly with heat load and humidity.
            </p>
         </div>
      </div>
    </div>
  );
};
