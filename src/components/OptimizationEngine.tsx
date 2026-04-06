import React, { useState } from 'react';
import { TrendingDown, DollarSign, Users, ArrowRight, Zap, Droplets, Info, Calculator, Clock, Wind, LayoutGrid } from 'lucide-react';
import { DataCenter } from '../types';

interface OptimizationEngineProps {
  data: DataCenter[];
  onApplyStrategy?: (dcId: string, pueReduction: number) => void;
}

interface Strategy {
  id: string;
  name: string;
  description: string;
  pueReduction: number; // Delta PUE
  capexCost: number; // USD
  icon: any;
  formula: string;
}

export const OptimizationEngine: React.FC<OptimizationEngineProps> = ({ data, onApplyStrategy }) => {
  const [selectedDCId, setSelectedDCId] = useState(data[0]?.id);
  const [appliedStrategies, setAppliedStrategies] = useState<Record<string, string[]>>({});

  const dc = data.find(d => d.id === selectedDCId) || data[0];

  const handleApply = (strategyId: string, pueReduction: number) => {
    if (!dc) return;
    
    const dcApplied = appliedStrategies[dc.id] || [];
    if (dcApplied.includes(strategyId)) return; // Already applied

    setAppliedStrategies(prev => ({
      ...prev,
      [dc.id]: [...dcApplied, strategyId]
    }));

    if (onApplyStrategy) {
      onApplyStrategy(dc.id, pueReduction);
    }
  };

  const strategies: Strategy[] = [
    {
      id: 'chiller-aging',
      name: 'Chiller Equal Aging (Eş Yaşlandırma)',
      description: 'Rotate chiller units based on runtime hours to maintain peak efficiency across the fleet.',
      pueReduction: 0.015,
      capexCost: 5000,
      icon: Clock,
      formula: 'ΔPUE = (Σ COP_old - Σ COP_balanced) / Total_Load'
    },
    {
      id: 'n-plus-1-airflow',
      name: 'N+1 Airflow Distribution (CRAH +1)',
      description: 'Running the redundant CRAH unit at partial load to improve static pressure and airflow uniformity.',
      pueReduction: 0.025,
      capexCost: 2000,
      icon: Wind,
      formula: 'ΔPUE = (P_fan_full - P_fan_distributed) / IT_Load'
    },
    {
      id: 'pump-vfd-opt',
      name: 'Pump VFD Optimization',
      description: 'Shift from full-capacity pumps to variable frequency drives based on real-time thermal load.',
      pueReduction: 0.035,
      capexCost: 15000,
      icon: Zap,
      formula: 'P_saving = P_rated * (1 - (Hz_actual/Hz_rated)^3)'
    },
    {
      id: 'aisle-containment',
      name: 'Hot/Cold Aisle Containment',
      description: 'Physical separation of air streams to prevent bypass and recirculation.',
      pueReduction: 0.08,
      capexCost: 45000,
      icon: Wind,
      formula: 'ΔPUE = (T_return_contained - T_return_open) * Cp * m_dot'
    },
    {
      id: 'transformer-opt',
      name: 'MV/LV Transformer Efficiency',
      description: 'Upgrading to high-efficiency amorphous core transformers to reduce no-load losses.',
      pueReduction: 0.012,
      capexCost: 25000,
      icon: Zap,
      formula: 'ΔP_loss = P_rated * (1 - η_new/η_old)'
    },
    {
      id: 'pdu-balancing',
      name: 'PDU Phase Balancing',
      description: 'Rebalancing IT loads across PDU phases to reduce neutral current and harmonic losses.',
      pueReduction: 0.008,
      capexCost: 3000,
      icon: LayoutGrid,
      formula: 'P_loss_neutral = I_neutral^2 * R_neutral'
    },
    {
      id: 'ups-eco-mode',
      name: 'UPS Eco-Mode Activation',
      description: 'Switching UPS to high-efficiency bypass mode during stable grid conditions.',
      pueReduction: 0.04,
      capexCost: 0,
      icon: Zap,
      formula: 'η_eco = 0.99 vs η_double_conv = 0.94'
    }
  ];

  if (!dc) return null;

  const annualEnergyKwh = dc.itLoad * 1000 * 8760 * dc.pue;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30">
            <TrendingDown className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Operational ROI Modeler</h3>
            <p className="text-xs text-slate-400">Mathematical Efficiency Simulations</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Fleet Coverage</p>
            <p className="text-xs font-bold text-indigo-400">{data.length} Facilities Analyzed</p>
          </div>
          <select 
            value={selectedDCId}
            onChange={(e) => setSelectedDCId(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            {data.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {strategies.map(strategy => {
          const annualSavings = annualEnergyKwh * (strategy.pueReduction / dc.pue) * dc.energyCostPerKwh;
          const paybackMonths = (strategy.capexCost / (annualSavings / 12)).toFixed(1);

          return (
            <div key={strategy.id} className="bg-slate-950/50 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-indigo-500/30 transition-all">
              <div className="flex justify-between items-start">
                <div className="flex gap-3">
                  <div className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                    <strategy.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{strategy.name}</h4>
                    <p className="text-[10px] text-slate-500 max-w-xs">{strategy.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-emerald-400 uppercase">ROI: {paybackMonths} Months</div>
                  <div className="text-[8px] text-slate-500 font-bold">CAPEX: ${strategy.capexCost.toLocaleString()}</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Efficiency Gain</p>
                  <p className="text-sm font-black text-white">-{strategy.pueReduction.toFixed(3)} PUE</p>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Annual Saving</p>
                  <p className="text-sm font-black text-emerald-400">${(annualSavings / 1000).toFixed(1)}k</p>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Model Basis</p>
                  <div className="flex items-center gap-1">
                    <Calculator className="w-3 h-3 text-indigo-400" />
                    <span className="text-[9px] font-mono text-slate-400 truncate">{strategy.formula}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {dc.type === 'Colocation' ? (
                  <div className="flex items-center gap-2 px-3 py-2 bg-indigo-500/5 border border-indigo-500/10 rounded-lg">
                    <Users className="w-3 h-3 text-indigo-400" />
                    <p className="text-[9px] text-indigo-300">
                      Tenant Pass-through Benefit: <span className="font-bold">${((annualSavings / (dc.tenantCount || 1)) / 12).toFixed(0)}/mo</span> saving per tenant.
                    </p>
                  </div>
                ) : <div />}
                
                <button
                  onClick={() => handleApply(strategy.id, strategy.pueReduction)}
                  disabled={appliedStrategies[dc.id]?.includes(strategy.id)}
                  className={`px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                    appliedStrategies[dc.id]?.includes(strategy.id)
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-900/20'
                  }`}
                >
                  {appliedStrategies[dc.id]?.includes(strategy.id) ? 'Strategy Applied' : 'Apply Simulation'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-slate-950 border border-slate-800 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-indigo-400" />
            <p className="text-[10px] font-bold text-white uppercase">Mathematical Modeling Note</p>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-[8px] font-bold text-slate-500 uppercase">
            <div className="w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
            Simulation Mode
          </div>
        </div>
        <p className="text-[10px] text-slate-500 leading-relaxed">
          Savings are calculated using the <span className="text-slate-300">Affinity Laws</span> for pumps and fans, and <span className="text-slate-300">Carnot Efficiency</span> models for chiller aging. ROI assumes a constant utility rate of <span className="text-slate-300">${dc.energyCostPerKwh}/kWh</span>.
        </p>
      </div>
    </div>
  );
};
