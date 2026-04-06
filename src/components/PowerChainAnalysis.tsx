import React from 'react';
import { Zap, ArrowRight, Activity, ShieldAlert } from 'lucide-react';
import { DataCenter } from '../types';

interface PowerChainAnalysisProps {
  dataCenter: DataCenter;
}

export const PowerChainAnalysis: React.FC<PowerChainAnalysisProps> = ({ dataCenter }) => {
  // Simulated power chain efficiency
  const chain = [
    { stage: 'MV Grid Input', efficiency: 1.0, loss: 0, label: '34.5kV / 11kV Utility Feed' },
    { stage: 'Main Transformer', efficiency: 0.985, loss: 1.5, label: 'MV to 400V/480V Step-down' },
    { stage: 'UPS System', efficiency: 0.94, loss: 4.5, label: 'Double Conversion & Battery Float' },
    { stage: 'LV Switchgear', efficiency: 0.992, loss: 0.8, label: 'Main Distribution Board (MDB)' },
    { stage: 'PDU / RPP', efficiency: 0.975, loss: 2.5, label: 'Rack Level Voltage Regulation' },
  ];

  const totalLoss = chain.reduce((acc, curr) => acc + curr.loss, 0);
  const itPower = dataCenter.itLoad;
  const totalInputPower = itPower * dataCenter.pue;
  const nonItPower = totalInputPower - itPower;
  
  // Estimate how much of the non-IT power is electrical loss vs cooling
  const electricalLossPower = (totalInputPower * (totalLoss / 100));
  const coolingPower = nonItPower - electricalLossPower;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/20 p-2 rounded-lg border border-amber-500/30">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Power Chain Efficiency</h3>
            <p className="text-xs text-slate-400">MV Grid to Rack PDU Analysis</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {chain.map((item, index) => (
          <div key={item.stage} className="relative">
            <div className="flex items-center justify-between p-3 bg-slate-950/50 border border-slate-800 rounded-xl relative overflow-hidden">
              {/* Power Flow Animation Background */}
              <div 
                className="absolute inset-0 bg-amber-500/5 transition-all duration-1000"
                style={{ width: `${item.efficiency * 100}%` }}
              />
              
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500">
                  0{index + 1}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{item.stage}</p>
                  <p className="text-[10px] text-slate-500">{item.label}</p>
                </div>
              </div>
              <div className="text-right relative z-10">
                <p className="text-xs font-bold text-emerald-400">{(item.efficiency * 100).toFixed(1)}% Eff.</p>
                <p className="text-[10px] text-rose-400">-{item.loss.toFixed(1)}% Loss</p>
              </div>
            </div>
            {index < chain.length - 1 && (
              <div className="flex justify-center py-1">
                <div className="w-0.5 h-4 bg-gradient-to-b from-amber-500/50 to-transparent animate-pulse" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Elec. Loss</p>
          </div>
          <p className="text-xl font-black text-white">{electricalLossPower.toFixed(2)} <span className="text-xs font-normal text-slate-500">MW</span></p>
          <p className="text-[10px] text-slate-500 mt-1">~{totalLoss.toFixed(1)}% of total input</p>
        </div>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <p className="text-[10px] font-bold text-slate-400 uppercase">Cooling Power</p>
          </div>
          <p className="text-xl font-black text-white">{coolingPower.toFixed(2)} <span className="text-xs font-normal text-slate-500">MW</span></p>
          <p className="text-[10px] text-slate-500 mt-1">Fans, Chillers, Pumps</p>
        </div>
      </div>
    </div>
  );
};
