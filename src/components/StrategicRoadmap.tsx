import React from 'react';
import { DataCenter } from '../types';
import { Milestone, ArrowRight, Target, ShieldCheck } from 'lucide-react';

interface StrategicRoadmapProps {
  data: DataCenter[];
}

export const StrategicRoadmap: React.FC<StrategicRoadmapProps> = ({ data }) => {
  const highPueSites = data.filter(d => d.pue > 1.3).length;
  const liquidCooledSites = data.filter(d => d.coolingSystem.toLowerCase().includes('liquid')).length;

  const steps = [
    {
      title: "Legacy Retrofit",
      desc: `Upgrade ${highPueSites} sites with PUE > 1.3 to containment systems.`,
      status: "In Progress",
      icon: Milestone,
      color: "text-amber-400"
    },
    {
      title: "Liquid Cooling Expansion",
      desc: `Currently ${liquidCooledSites} sites. Target 25% of fleet by 2027.`,
      status: "Strategic",
      icon: Target,
      color: "text-indigo-400"
    },
    {
      title: "Grid Independence",
      desc: "Implement microgrid and BESS at all Tier 4 facilities.",
      status: "Planned",
      icon: ShieldCheck,
      color: "text-emerald-400"
    }
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm h-full">
      <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
        <Milestone className="w-5 h-5 text-indigo-400" />
        Fleet Strategy Roadmap
      </h3>

      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={i} className="relative pl-8 border-l-2 border-slate-800 pb-2 last:pb-0">
            <div className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center`}>
               <div className={`w-2 h-2 rounded-full ${step.color.replace('text', 'bg')}`} />
            </div>
            
            <div className="flex justify-between items-start mb-1">
              <h4 className="text-sm font-bold text-slate-100">{step.title}</h4>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{step.status}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">{step.desc}</p>
            
            <button className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest">
              View Technical Specs
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
