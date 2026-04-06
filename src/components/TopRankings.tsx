import React from 'react';
import { DataCenter } from '../types';
import { Trophy, MapPin, Zap } from 'lucide-react';

interface TopRankingsProps {
  data: DataCenter[];
}

export const TopRankings: React.FC<TopRankingsProps> = ({ data }) => {
  const sorted = [...data].sort((a, b) => a.pue - b.pue).slice(0, 5);

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          Efficiency Leaders
        </h3>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Top 5 PUE</span>
      </div>
      
      <div className="divide-y divide-slate-800">
        {sorted.map((dc, index) => (
          <div key={dc.id} className="p-4 hover:bg-slate-800/50 transition-colors group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-lg font-black text-slate-700 group-hover:text-indigo-500 transition-colors">
                  0{index + 1}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">{dc.name}</h4>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" />
                    {dc.location}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-emerald-400">{dc.pue.toFixed(3)}</div>
                <div className="text-[10px] text-slate-500 font-bold uppercase">PUE</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                <Zap className="w-3 h-3 text-amber-500" />
                {dc.totalPower} MW
              </div>
              <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 rounded-full" 
                  style={{ width: `${(1.5 - dc.pue) / 0.5 * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
