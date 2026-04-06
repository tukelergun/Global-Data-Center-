import React, { useState } from 'react';
import { DataCenter } from '../types';
import { GitCompare, ChevronRight, Search } from 'lucide-react';

interface FacilityComparatorProps {
  data: DataCenter[];
}

export const FacilityComparator: React.FC<FacilityComparatorProps> = ({ data }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = data.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else if (selectedIds.length < 2) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const dc1 = data.find(d => d.id === selectedIds[0]);
  const dc2 = data.find(d => d.id === selectedIds[1]);

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
        <GitCompare className="w-5 h-5 text-emerald-400" />
        Facility Comparator
      </h3>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input 
          className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors"
          placeholder="Search facilities..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="max-h-40 overflow-y-auto mb-6 custom-scrollbar space-y-1">
        {filtered.map(dc => (
          <button
            key={dc.id}
            onClick={() => toggleSelect(dc.id)}
            className={`w-full text-left p-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
              selectedIds.includes(dc.id) ? 'bg-indigo-600/20 border border-indigo-500/50 text-indigo-100' : 'hover:bg-slate-800 text-slate-400'
            }`}
          >
            <span>{dc.name}</span>
            {selectedIds.includes(dc.id) && <ChevronRight className="w-3 h-3" />}
          </button>
        ))}
      </div>

      {dc1 && dc2 ? (
        <div className="space-y-3">
          <div className="grid grid-cols-3 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2">
            <span>Metric</span>
            <span className="text-center truncate">{dc1.name}</span>
            <span className="text-center truncate">{dc2.name}</span>
          </div>
          {[
            { label: 'PUE', val1: dc1.pue, val2: dc2.pue, better: (a: number, b: number) => a < b },
            { label: 'WUE', val1: dc1.wue, val2: dc2.wue, better: (a: number, b: number) => a < b },
            { label: 'Density', val1: dc1.maxRackDensity, val2: dc2.maxRackDensity, better: (a: number, b: number) => a > b },
          ].map(row => (
            <div key={row.label} className="grid grid-cols-3 text-xs py-1">
              <span className="text-slate-400 font-medium">{row.label}</span>
              <span className={`text-center font-bold ${row.better(row.val1, row.val2) ? 'text-emerald-400' : 'text-slate-300'}`}>
                {row.val1.toFixed(2)}
              </span>
              <span className={`text-center font-bold ${row.better(row.val2, row.val1) ? 'text-emerald-400' : 'text-slate-300'}`}>
                {row.val2.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-slate-800 rounded-xl">
           <p className="text-xs text-slate-500">Select 2 facilities to compare mechanical performance</p>
        </div>
      )}
    </div>
  );
};
