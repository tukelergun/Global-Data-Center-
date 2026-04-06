import React from 'react';
import { DataCenter } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Layers } from 'lucide-react';

interface MultiAxisAnalysisProps {
  data: DataCenter[];
}

export const MultiAxisAnalysis: React.FC<MultiAxisAnalysisProps> = ({ data }) => {
  // Aggregate data for a fleet overview
  const avgPue = data.reduce((acc, d) => acc + d.pue, 0) / data.length;
  const avgWue = data.reduce((acc, d) => acc + d.wue, 0) / data.length;
  const avgCue = data.reduce((acc, d) => acc + d.cue, 0) / data.length;
  const avgDensity = data.reduce((acc, d) => acc + d.maxRackDensity, 0) / data.length;
  const avgDeploy = data.reduce((acc, d) => acc + d.deployRate, 0) / data.length;

  // Normalize for 0-100 scale (rough estimation)
  const chartData = [
    { subject: 'Efficiency (PUE)', A: Math.max(0, (2 - avgPue) * 50), fullMark: 100 },
    { subject: 'Water (WUE)', A: Math.max(0, (2.5 - avgWue) * 40), fullMark: 100 },
    { subject: 'Carbon (CUE)', A: Math.max(0, (1 - avgCue) * 100), fullMark: 100 },
    { subject: 'Density', A: Math.min(100, (avgDensity / 60) * 100), fullMark: 100 },
    { subject: 'Utilization', A: avgDeploy, fullMark: 100 },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 backdrop-blur-sm flex flex-col">
      <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
        <Layers className="w-5 h-5 text-indigo-400" />
        Fleet Performance Profile
      </h3>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Fleet Avg"
              dataKey="A"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.5}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', fontSize: '12px' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
