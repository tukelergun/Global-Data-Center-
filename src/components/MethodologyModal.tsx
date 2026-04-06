import React from 'react';
import { X, BookOpen, Calculator, Info, Droplets, Zap, Leaf, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MethodologyModal: React.FC<MethodologyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Calculation Methodology</h2>
              <p className="text-sm text-slate-400">ISO/IEC 30134 Standard Framework</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
          {/* PUE Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-indigo-400">
              <Zap className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-wider">PUE: Power Usage Effectiveness</h3>
            </div>
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
              <p className="text-2xl font-mono text-white mb-4 text-center">
                PUE = Total Facility Power / IT Equipment Power
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                PUE is the industry-standard metric for data center energy efficiency. A PUE of 1.0 represents 100% efficiency, where all power goes to IT. 
                <br /><br />
                <span className="text-indigo-300 font-bold">AI Specifics:</span> High-density AI clusters (NVIDIA H100/H200) require specialized power delivery. In AI-ready sites, we track "Partial PUE" (pPUE) for specific liquid-cooled pods to isolate mechanical overhead.
              </p>
            </div>
          </section>

          {/* WUE Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <Droplets className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-wider">WUE: Water Usage Effectiveness</h3>
            </div>
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
              <p className="text-2xl font-mono text-white mb-4 text-center">
                WUE = Annual Water Usage / IT Equipment Energy (kWh)
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                WUE measures the liters of water used per kilowatt-hour of IT energy. 
                <br /><br />
                <span className="text-emerald-300 font-bold">AI Impact:</span> AI training generates massive heat. While liquid cooling (DLC) is more energy-efficient, the primary cooling loop (Chilled Water vs. Adiabatic) determines the WUE. Closed-loop DLC systems aim for WUE &lt; 0.2.
              </p>
            </div>
          </section>

          {/* CUE Section */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 text-purple-400">
              <Leaf className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-wider">CUE: Carbon Usage Effectiveness</h3>
            </div>
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
              <p className="text-2xl font-mono text-white mb-4 text-center">
                CUE = Total CO2 Emissions / IT Equipment Energy (kWh)
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                CUE quantifies the carbon footprint of the facility relative to its compute output. 
                <br /><br />
                <span className="text-purple-300 font-bold">Grid Mix:</span> CUE is heavily dependent on the local utility grid's carbon intensity (e.g., Sweden's hydro/nuclear vs. coal-heavy regions).
              </p>
            </div>
          </section>

          {/* AI Data Center Methodology */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-amber-400">
              <Calculator className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-wider">AI Infrastructure Methodology</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <h4 className="text-sm font-bold text-white mb-2">Direct Liquid Cooling (DLC)</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  For AI workloads {'>'} 40kW/rack, air cooling is insufficient. We calculate efficiency based on the "Approach Temperature" of the Cooling Distribution Unit (CDU).
                </p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                <h4 className="text-sm font-bold text-white mb-2">Compute-to-Cooling Ratio</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  A new metric for AI DCs measuring the ratio of IT power to mechanical power specifically for GPU clusters.
                </p>
              </div>
            </div>
          </section>

          {/* Deep Dive: Dynamic Modeling */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-rose-400">
              <Activity className="w-6 h-6" />
              <h3 className="text-lg font-bold uppercase tracking-wider">Deep Dive: Dynamic Efficiency Modeling</h3>
            </div>
            <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="text-rose-400 font-bold">Data Source Transparency:</span> The values displayed in this dashboard are a hybrid of <span className="text-white underline decoration-rose-500/50">Publicly Reported Benchmarks</span> (e.g., Meta Luleå, Google Hamina) and <span className="text-white underline decoration-rose-500/50">Stochastic Simulation Models</span>. 
                <br /><br />
                Real-time DCIM (Data Center Infrastructure Management) data for all global sites is proprietary. To bridge this gap, EcoCenter uses a <span className="text-white font-bold">Dynamic Thermal Model</span> that adjusts PUE/WUE based on local ambient conditions:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <h5 className="text-xs font-bold text-white mb-1">PUE vs. Dry Bulb Temp</h5>
                  <p className="text-[10px] text-slate-500">As outdoor temperature rises, mechanical cooling (Chillers) must work harder, increasing PUE. Free cooling (Economizers) are utilized when ambient temp is below 18°C.</p>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <h5 className="text-xs font-bold text-white mb-1">WUE vs. Wet Bulb Temp</h5>
                  <p className="text-[10px] text-slate-500">Adiabatic systems consume water to lower air temperature via evaporation. WUE spikes during high-humidity or high-heat periods to maintain ASHRAE compliance.</p>
                </div>
              </div>

              <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                <p className="text-[11px] text-indigo-300 italic">
                  "Our simulation engine uses TMY3 (Typical Meteorological Year) data to estimate hourly efficiency fluctuations for sites without live telemetry."
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="p-6 bg-slate-950 border-t border-slate-800 flex items-center gap-3">
          <Info className="w-5 h-5 text-indigo-400" />
          <p className="text-xs text-slate-500">
            All calculations are verified against ASHRAE TC 9.9 guidelines for high-density computing environments.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
