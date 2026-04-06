import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { 
  Plus, 
  Activity, 
  Zap, 
  Leaf, 
  Cpu, 
  Shield, 
  BookOpen, 
  MessageCircle,
  Menu,
  Bell,
  Search,
  Database,
  LayoutGrid,
  Sparkles
} from 'lucide-react';
import { MetricCard } from './components/MetricCard';
import { TopRankings } from './components/TopRankings';
import { AddLogModal } from './components/AddLogModal';
import { ChatModal } from './components/ChatModal';
import { GlobalMap } from './components/GlobalMap';
import { EfficiencySimulator } from './components/EfficiencySimulator';
import { StrategicRoadmap } from './components/StrategicRoadmap';
import { MultiAxisAnalysis } from './components/MultiAxisAnalysis';
import { AshraeEnvelope } from './components/AshraeEnvelope';
import { FacilityComparator } from './components/FacilityComparator';
import { DataSourceModal } from './components/DataSourceModal';
import { BMSIntegration } from './components/BMSIntegration';
import { MethodologyModal } from './components/MethodologyModal';
import { AIInfrastructureView } from './components/AIInfrastructureView';
import { ThermalDynamicsChart } from './components/ThermalDynamicsChart';
import { OptimizationEngine } from './components/OptimizationEngine';
import { PredictiveForecaster } from './components/PredictiveForecaster';
import { DataHallDrilldown } from './components/DataHallDrilldown';
import { PowerChainAnalysis } from './components/PowerChainAnalysis';
import { DataCenter } from './types';
import { generateSimulatedBenchmarks, analyzeCoolingEfficiency } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

// MASSIVE DATASET FOR GLOBAL CONTEXT > 1MW (Including Edge & AI)
const INITIAL_DATA: DataCenter[] = [
  // --- AI INFRASTRUCTURE ---
  {
    id: 'ai1',
    name: 'NVIDIA DGX Cluster - Santa Clara',
    location: 'Santa Clara, USA',
    type: 'Enterprise',
    coolingSystem: 'Direct Liquid Cooling (DLC)',
    coolingCircuit: 'Closed Loop',
    totalPower: 25.0,
    itLoad: 22.0,
    pue: 1.12,
    wue: 0.15,
    cue: 0.35,
    upsSystem: 'Static UPS (Li-Ion)',
    maxRackDensity: 80,
    itLoadPerSqM: 8.5,
    deployRate: 95,
    gridCapacity: 30.0,
    tierLevel: 3,
    costFactor: 5,
    designTemp: 28,
    designHumidity: 45,
    dataConfidence: 'Audited',
    isAIReady: true,
    liquidCoolingRatio: 0.85,
    chipTempTarget: 62,
    energyCostPerKwh: 0.12,
    waterCostPerM3: 1.5,
    slaCompliance: 0.9999,
    halls: [
      { id: 'h1', name: 'AI Pod 1', itLoad: 10, pue: 1.10, status: 'Healthy', utilization: 0.85, isAIHall: true },
      { id: 'h2', name: 'AI Pod 2', itLoad: 12, pue: 1.14, status: 'Healthy', utilization: 0.92, isAIHall: true }
    ]
  },
  {
    id: 'ai2',
    name: 'CoreWeave AI Pod 4',
    location: 'New Jersey, USA',
    type: 'Colocation',
    coolingSystem: 'Rear Door Heat Exchanger (RDHx)',
    coolingCircuit: 'Hybrid',
    totalPower: 12.0,
    itLoad: 10.5,
    pue: 1.14,
    wue: 0.25,
    cue: 0.42,
    upsSystem: 'Static UPS (Li-Ion)',
    maxRackDensity: 45,
    itLoadPerSqM: 6.2,
    deployRate: 88,
    gridCapacity: 15.0,
    tierLevel: 3,
    costFactor: 4,
    designTemp: 26,
    designHumidity: 50,
    dataConfidence: 'Live Meter',
    isAIReady: true,
    liquidCoolingRatio: 0.60,
    chipTempTarget: 68,
    energyCostPerKwh: 0.14,
    waterCostPerM3: 1.8,
    tenantCount: 12,
    slaCompliance: 0.9995,
    halls: [
      { id: 'h3', name: 'Hall A', itLoad: 5, pue: 1.12, status: 'Healthy', utilization: 0.75 },
      { id: 'h4', name: 'Hall B (GPU)', itLoad: 5.5, pue: 1.16, status: 'Warning', utilization: 0.95, isAIHall: true }
    ]
  },
  // --- NORDICS ---
  { 
    id: '1', 
    name: 'Meta Luleå 1', 
    location: 'Luleå, Sweden', 
    type: 'Hyperscale',
    coolingSystem: 'All Air (Free Cooling)',
    coolingCircuit: 'None', 
    totalPower: 120.0, 
    itLoad: 115.0, 
    pue: 1.07,
    wue: 0.1,
    cue: 0.02, 
    upsSystem: 'Distributed Battery',
    maxRackDensity: 15,
    itLoadPerSqM: 1.8,
    deployRate: 92,
    gridCapacity: 150.0,
    tierLevel: 4,
    costFactor: 3,
    designTemp: 26,
    designHumidity: 45,
    dataConfidence: 'Audited',
    connectivityType: 'Secure Gateway',
    energyCostPerKwh: 0.08,
    waterCostPerM3: 1.2,
    slaCompliance: 0.99999,
    halls: [
      { id: 'h10', name: 'Hall 1', itLoad: 40, pue: 1.06, status: 'Healthy', utilization: 0.88 },
      { id: 'h11', name: 'Hall 2', itLoad: 40, pue: 1.07, status: 'Healthy', utilization: 0.92 },
      { id: 'h12', name: 'Hall 3', itLoad: 35, pue: 1.08, status: 'Healthy', utilization: 0.85 }
    ]
  },
  // --- COLOCATION ---
  {
    id: 'c1',
    name: 'Equinix LD8',
    location: 'London, UK',
    type: 'Colocation',
    coolingSystem: 'Mega CRAH + Chiller',
    coolingCircuit: 'Closed Loop',
    totalPower: 18.0,
    itLoad: 14.0,
    pue: 1.45,
    wue: 0.45,
    cue: 0.38,
    upsSystem: 'Static UPS (VRLA)',
    maxRackDensity: 12,
    itLoadPerSqM: 1.5,
    deployRate: 82,
    gridCapacity: 22.0,
    tierLevel: 3,
    costFactor: 4,
    designTemp: 22,
    designHumidity: 50,
    dataConfidence: 'Audited',
    energyCostPerKwh: 0.18,
    waterCostPerM3: 2.2,
    tenantCount: 45,
    slaCompliance: 0.9999,
    halls: [
      { id: 'h5', name: 'Hall 1', itLoad: 4, pue: 1.42, status: 'Healthy', utilization: 0.80 },
      { id: 'h6', name: 'Hall 2', itLoad: 4, pue: 1.48, status: 'Warning', utilization: 0.85 },
      { id: 'h7', name: 'Hall 3', itLoad: 6, pue: 1.44, status: 'Healthy', utilization: 0.78 }
    ]
  },
  {
    id: 'c2',
    name: 'Digital Realty AMS17',
    location: 'Amsterdam, Netherlands',
    type: 'Colocation',
    coolingSystem: 'Indirect Adiabatic',
    coolingCircuit: 'Hybrid',
    totalPower: 40.0,
    itLoad: 32.0,
    pue: 1.22,
    wue: 0.35,
    cue: 0.28,
    upsSystem: 'DRUPS (Diesel Rotary)',
    maxRackDensity: 25,
    itLoadPerSqM: 2.8,
    deployRate: 75,
    gridCapacity: 50.0,
    tierLevel: 3,
    costFactor: 4,
    designTemp: 24,
    designHumidity: 45,
    dataConfidence: 'Audited',
    energyCostPerKwh: 0.15,
    waterCostPerM3: 1.6,
    tenantCount: 85,
    slaCompliance: 0.9999,
    halls: [
      { id: 'h20', name: 'Hall A', itLoad: 10, pue: 1.20, status: 'Healthy', utilization: 0.70 },
      { id: 'h21', name: 'Hall B', itLoad: 12, pue: 1.25, status: 'Healthy', utilization: 0.82 },
      { id: 'h22', name: 'Hall C', itLoad: 10, pue: 1.21, status: 'Healthy', utilization: 0.65 }
    ]
  },
  // --- EDGE ---
  {
    id: 'e1',
    name: 'EdgeConneX Istanbul',
    location: 'Istanbul, Turkey',
    type: 'Edge',
    coolingSystem: 'DX Cooling',
    coolingCircuit: 'Direct',
    totalPower: 5.0,
    itLoad: 3.5,
    pue: 1.55,
    wue: 0.05,
    cue: 0.52,
    upsSystem: 'Static UPS (VRLA)',
    maxRackDensity: 10,
    itLoadPerSqM: 1.1,
    deployRate: 65,
    gridCapacity: 6.0,
    tierLevel: 3,
    costFactor: 3,
    designTemp: 22,
    designHumidity: 50,
    dataConfidence: 'Estimated',
    energyCostPerKwh: 0.11,
    waterCostPerM3: 1.1,
    slaCompliance: 0.999,
    halls: [
      { id: 'h30', name: 'MicroHall 1', itLoad: 1.5, pue: 1.52, status: 'Healthy', utilization: 0.60 },
      { id: 'h31', name: 'MicroHall 2', itLoad: 2.0, pue: 1.58, status: 'Warning', utilization: 0.75 }
    ]
  },
  {
    id: 'h1',
    name: 'Google Hamina',
    location: 'Hamina, Finland',
    type: 'Hyperscale',
    coolingSystem: 'Seawater Cooling',
    coolingCircuit: 'Open Loop',
    totalPower: 60.0,
    itLoad: 55.0,
    pue: 1.11,
    wue: 0.05,
    cue: 0.08,
    upsSystem: 'Distributed Battery',
    maxRackDensity: 35,
    itLoadPerSqM: 3.2,
    deployRate: 98,
    gridCapacity: 70.0,
    tierLevel: 3,
    costFactor: 4,
    designTemp: 25,
    designHumidity: 45,
    dataConfidence: 'Audited',
    energyCostPerKwh: 0.09,
    waterCostPerM3: 1.0,
    slaCompliance: 0.9999,
    halls: [
      { id: 'h40', name: 'Hall 1', itLoad: 25, pue: 1.10, status: 'Healthy', utilization: 0.95 },
      { id: 'h41', name: 'Hall 2', itLoad: 30, pue: 1.12, status: 'Healthy', utilization: 0.98 }
    ]
  }
];

const App: React.FC = () => {
  const [dataCenters, setDataCenters] = useState<DataCenter[]>(INITIAL_DATA);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isChatOpen, setChatOpen] = useState(false);
  const [isBMSOpen, setBMSOpen] = useState(false);
  const [isSourceOpen, setIsSourceOpen] = useState(false);
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isSystemLive, setIsSystemLive] = useState(false);
  const [activeTab, setActiveTab] = useState<'fleet' | 'ai' | 'optimization'>('fleet');
  const [selectedDCId, setSelectedDCId] = useState<string>(INITIAL_DATA[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const stats = {
    avgPue: (dataCenters.reduce((acc, curr) => acc + curr.pue, 0) / dataCenters.length).toFixed(3),
    avgCue: (dataCenters.reduce((acc, curr) => acc + curr.cue, 0) / dataCenters.length).toFixed(2),
    totalPower: dataCenters.reduce((acc, curr) => acc + curr.totalPower, 0).toFixed(1),
  };

  const selectedDC = dataCenters.find(dc => dc.id === selectedDCId) || dataCenters[0];

  const handleBMSConnect = () => {
     setIsSystemLive(true);
     setDataCenters(prev => prev.map(dc => ({
        ...dc,
        dataConfidence: 'Live Meter',
        connectivityType: 'Secure Gateway'
     })));
  };

  const handleAddLog = (newLog: Omit<DataCenter, 'id'>) => {
    const logWithId = { 
        ...newLog, 
        id: crypto.randomUUID(), 
        dataConfidence: 'Self-Reported' as const,
        connectivityType: 'Manual' as const 
    };
    setDataCenters(prev => [...prev, logWithId]);
  };

  const handleApplyStrategy = (dcId: string, pueReduction: number) => {
    setDataCenters(prev => prev.map(dc => {
      if (dc.id === dcId) {
        const newPue = Math.max(1.02, dc.pue - pueReduction);
        // Also update halls proportionally
        const updatedHalls = dc.halls?.map(hall => ({
          ...hall,
          pue: Math.max(1.02, hall.pue - pueReduction)
        }));
        return { ...dc, pue: newPue, halls: updatedHalls };
      }
      return dc;
    }));
  };

  const handleGenerateAI = async () => {
    setIsLoadingAI(true);
    try {
      const simulated = await generateSimulatedBenchmarks(5);
      setDataCenters(prev => [...prev, ...simulated]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const chartData = [...dataCenters].sort((a, b) => a.pue - b.pue).slice(0, 10);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-white hidden sm:block">
              {activeTab === 'fleet' ? 'Fleet Management' : activeTab === 'ai' ? 'AI Infrastructure' : 'ROI Optimization'}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-full px-3 py-1.5">
              <Search className="w-4 h-4 text-slate-500 mr-2" />
              <input 
                type="text" 
                placeholder="Search facilities..." 
                className="bg-transparent border-none text-xs text-slate-300 focus:ring-0 w-32 xl:w-48"
              />
            </div>
            
            <button className="p-2 hover:bg-slate-900 rounded-full text-slate-400 relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-slate-950" />
            </button>
            
            <div className="h-8 w-px bg-slate-800 mx-1" />
            
            <button className="flex items-center gap-2 p-1.5 hover:bg-slate-900 rounded-full transition-colors">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                TE
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-white leading-none">Tukel Ergun</p>
                <p className="text-[10px] text-slate-500 font-medium">Administrator</p>
              </div>
            </button>
          </div>
        </header>

        <main className="px-4 sm:px-8 py-8">
          
          {/* Top Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                {activeTab === 'fleet' ? 'Global Fleet Overview' : activeTab === 'ai' ? 'AI-Ready Infrastructure' : 'Operational ROI Modeler'}
              </h2>
              <p className="text-sm text-slate-400 font-medium">
                {activeTab === 'fleet' ? 'Real-time monitoring across all global nodes' : activeTab === 'ai' ? 'High-density GPU clusters and liquid cooling' : 'Mathematical efficiency simulations and OPEX reduction'}
              </p>
            </div>

            <div className="flex gap-3 flex-wrap w-full md:w-auto justify-end">
               <button
                onClick={() => setIsMethodologyOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl text-xs font-bold transition-all"
              >
                <BookOpen className="w-4 h-4" />
                Methodology
              </button>
               <button
                onClick={() => setBMSOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all"
              >
                <Shield className="w-4 h-4" />
                Connect BMS
              </button>
               <button
                onClick={() => setChatOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-indigo-400 border border-indigo-500/30 rounded-xl text-xs font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Expert AI
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-900/20"
              >
                <Plus className="w-4 h-4" />
                Add Log
              </button>
            </div>
          </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard 
            title="Global Avg PUE" 
            value={stats.avgPue} 
            icon={Activity} 
            trend="Energy Efficiency"
            trendUp={Number(stats.avgPue) < 1.5}
          />
          <MetricCard 
            title="Global Avg CUE" 
            value={`${stats.avgCue} kg/kWh`} 
            icon={Leaf} 
            color="emerald"
            trend="Carbon Intensity"
            trendUp={Number(stats.avgCue) < 0.4}
          />
          <MetricCard 
            title="Tracked Capacity" 
            value={`${stats.totalPower} MW`} 
            icon={Zap} 
            color="amber"
          />
           <MetricCard 
            title="Facilities Tracked" 
            value={dataCenters.length}
            icon={Cpu} 
            color="purple"
          />
        </div>

        {/* Tab Content */}
        {activeTab === 'fleet' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 flex flex-col gap-6">
                <TopRankings data={dataCenters} />
                <PredictiveForecaster />
                <FacilityComparator data={dataCenters} />
              </div>
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[400px]">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm flex flex-col">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Efficiency Leaders (PUE)</h3>
                        <div className="flex-1 min-h-0">
                            <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                <XAxis type="number" stroke="#94a3b8" hide />
                                <YAxis type="category" dataKey="name" stroke="#94a3b8" width={120} tick={{fontSize: 10}} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} cursor={{fill: '#334155', opacity: 0.2}} />
                                <Bar dataKey="pue" radius={[0, 4, 4, 0]} barSize={16}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.pue < 1.1 ? '#34d399' : entry.pue < 1.3 ? '#2dd4bf' : '#fbbf24'} />
                                ))}
                                </Bar>
                            </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <MultiAxisAnalysis data={dataCenters} />
                </div>
                
                {/* Data Hall Drilldown Section */}
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <LayoutGrid className="w-5 h-5 text-purple-400" />
                        Granular Facility Analysis
                      </h3>
                      <select 
                        value={selectedDCId}
                        onChange={(e) => setSelectedDCId(e.target.value)}
                        className="bg-slate-900 border border-slate-800 text-xs text-slate-300 rounded-lg px-3 py-1 focus:outline-none focus:border-indigo-500"
                      >
                        {dataCenters.map(dc => (
                          <option key={dc.id} value={dc.id}>{dc.name}</option>
                        ))}
                      </select>
                   </div>
                   <DataHallDrilldown dataCenter={selectedDC} />
                </div>

                <div className="h-[400px]">
                    <AshraeEnvelope data={dataCenters} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <StrategicRoadmap data={dataCenters} />
               <GlobalMap data={dataCenters} />
            </div>
          </div>
        ) : activeTab === 'ai' ? (
          <div className="space-y-8">
            <AIInfrastructureView data={dataCenters} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-amber-400" />
                    AI Workload Simulation
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    Simulate the deployment of high-density GPU clusters (H100/H200) and analyze the impact on facility PUE and cooling distribution.
                  </p>
                  <button 
                    onClick={handleGenerateAI}
                    disabled={isLoadingAI}
                    className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Cpu className="w-5 h-5" />
                    {isLoadingAI ? 'Provisioning AI Pods...' : 'Deploy AI Reference Architecture'}
                  </button>
               </div>
               <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-emerald-400" />
                    Liquid Cooling Compliance
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    Verify that your facility's secondary cooling loop meets the flow rate and pressure requirements for Direct Liquid Cooling (DLC).
                  </p>
                  <div className="flex items-center gap-4 p-4 bg-slate-950 rounded-xl border border-slate-800">
                     <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
                        <CheckCircle className="w-6 h-6 text-emerald-400" />
                     </div>
                     <div>
                        <p className="text-xs font-bold text-slate-200">System Ready</p>
                        <p className="text-[10px] text-slate-500">All AI-ready sites are within thermal compliance.</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             <OptimizationEngine data={dataCenters} onApplyStrategy={handleApplyStrategy} />
             <div className="flex flex-col gap-6">
                <PowerChainAnalysis dataCenter={dataCenters.find(d => d.id === selectedDCId) || dataCenters[0]} />
                <EfficiencySimulator />
                <ThermalDynamicsChart />
             </div>
          </div>
        )}
      </main>

      <AddLogModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} onAdd={handleAddLog} />
      <ChatModal isOpen={isChatOpen} onClose={() => setChatOpen(false)} data={dataCenters} />
      <BMSIntegration isOpen={isBMSOpen} onClose={() => setBMSOpen(false)} onConnectionSuccess={handleBMSConnect} />
      <DataSourceModal isOpen={isSourceOpen} onClose={() => setIsSourceOpen(false)} />
      <MethodologyModal isOpen={isMethodologyOpen} onClose={() => setIsMethodologyOpen(false)} />
      </div>
    </div>
  );
};

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export default App;
