import React from 'react';
import { DataCenter } from '../types';
import { Globe, MapPin } from 'lucide-react';

interface GlobalMapProps {
  data: DataCenter[];
}

export const GlobalMap: React.FC<GlobalMapProps> = ({ data }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-400" />
          Global Facility Distribution
        </h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            High Efficiency
          </span>
          <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
            <div className="w-2 h-2 rounded-full bg-amber-500" />
            Standard
          </span>
        </div>
      </div>

      <div className="flex-1 relative bg-slate-950/50 rounded-xl border border-slate-800/50 overflow-hidden group">
        {/* Placeholder for an actual map library like react-simple-maps or d3-geo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
           <Globe className="w-48 h-48 text-slate-600" />
        </div>
        
        <div className="absolute inset-0 p-4 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {data.slice(0, 12).map(dc => (
              <div key={dc.id} className="bg-slate-900/80 border border-slate-800 p-2 rounded-lg flex items-start gap-2 hover:border-indigo-500/50 transition-colors cursor-default">
                <MapPin className={`w-3 h-3 shrink-0 mt-0.5 ${dc.pue < 1.15 ? 'text-emerald-400' : 'text-amber-400'}`} />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-200 truncate">{dc.name}</p>
                  <p className="text-[8px] text-slate-500 truncate">{dc.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 right-4 bg-slate-900/90 border border-slate-800 px-3 py-2 rounded-lg backdrop-blur-md">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Nodes</p>
           <p className="text-xl font-black text-white">{data.length}</p>
        </div>
      </div>
    </div>
  );
};
