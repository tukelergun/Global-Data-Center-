import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { CloudRain, Sun, Wind, Thermometer, TrendingUp } from 'lucide-react';

export const PredictiveForecaster: React.FC = () => {
  const forecastData = [
    { day: 'Mon', temp: 22, pue: 1.15, weather: 'Sunny' },
    { day: 'Tue', temp: 25, pue: 1.18, weather: 'Sunny' },
    { day: 'Wed', temp: 30, pue: 1.25, weather: 'Heatwave' },
    { day: 'Thu', temp: 32, pue: 1.30, weather: 'Heatwave' },
    { day: 'Fri', temp: 28, pue: 1.22, weather: 'Cloudy' },
    { day: 'Sat', temp: 20, pue: 1.12, weather: 'Rainy' },
    { day: 'Sun', temp: 18, pue: 1.08, weather: 'Free Cooling' },
  ];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/20 p-2 rounded-lg border border-amber-500/30">
            <TrendingUp className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">7-Day Predictive PUE</h3>
            <p className="text-xs text-slate-400">Weather-Based Efficiency Forecasting</p>
          </div>
        </div>
      </div>

      <div className="h-[200px] w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecastData}>
            <defs>
              <linearGradient id="colorPue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} />
            <YAxis stroke="#94a3b8" fontSize={10} domain={[1.0, 1.4]} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
              itemStyle={{ color: '#f1f5f9' }}
            />
            <Area type="monotone" dataKey="pue" stroke="#6366f1" fillOpacity={1} fill="url(#colorPue)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {forecastData.map(d => (
          <div key={d.day} className="flex flex-col items-center p-2 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-[8px] font-bold text-slate-500 uppercase mb-1">{d.day}</span>
            {d.weather === 'Sunny' && <Sun className="w-3 h-3 text-amber-400 mb-1" />}
            {d.weather === 'Heatwave' && <Thermometer className="w-3 h-3 text-rose-400 mb-1" />}
            {d.weather === 'Cloudy' && <Wind className="w-3 h-3 text-slate-400 mb-1" />}
            {d.weather === 'Rainy' && <CloudRain className="w-3 h-3 text-indigo-400 mb-1" />}
            {d.weather === 'Free Cooling' && <Wind className="w-3 h-3 text-emerald-400 mb-1" />}
            <span className="text-[10px] font-bold text-white">{d.pue.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
