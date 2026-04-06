import React from 'react';
import { DataCenter } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';
import { Thermometer } from 'lucide-react';

interface AshraeEnvelopeProps {
  data: DataCenter[];
}

export const AshraeEnvelope: React.FC<AshraeEnvelopeProps> = ({ data }) => {
  const chartData = data.map(d => ({
    x: d.designTemp,
    y: d.designHumidity,
    name: d.name,
    pue: d.pue
  }));

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
          <Thermometer className="w-5 h-5 text-rose-400" />
          ASHRAE Thermal Envelope
        </h3>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Design Setpoints</span>
      </div>
      
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Temperature" 
              unit="°C" 
              stroke="#94a3b8" 
              domain={[15, 35]}
              label={{ value: 'Supply Temp (°C)', position: 'bottom', fill: '#64748b', fontSize: 10 }}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Humidity" 
              unit="%" 
              stroke="#94a3b8" 
              domain={[20, 80]}
              label={{ value: 'Relative Humidity (%)', angle: -90, position: 'left', fill: '#64748b', fontSize: 10 }}
            />
            <ZAxis type="number" dataKey="pue" range={[50, 400]} name="PUE" />
            
            {/* ASHRAE Recommended Envelope (Approximate) */}
            <ReferenceArea x1={18} x2={27} y1={40} y2={60} fill="#10b981" fillOpacity={0.1} stroke="#10b981" strokeDasharray="3 3" />
            
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
            />
            <Scatter name="Facilities" data={chartData} fill="#6366f1">
               {chartData.map((entry, index) => (
                 <circle key={`dot-${index}`} fill={entry.x > 27 ? '#f43f5e' : '#6366f1'} />
               ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
         <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-emerald-500/20 border border-emerald-500/50 border-dashed" />
            ASHRAE Recommended
         </div>
         <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-rose-500" />
            High Temp Risk
         </div>
      </div>
    </div>
  );
};
