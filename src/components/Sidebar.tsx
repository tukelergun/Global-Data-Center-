import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  TrendingDown, 
  Settings, 
  LogOut, 
  Database, 
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: 'fleet' | 'ai' | 'optimization';
  setActiveTab: (tab: 'fleet' | 'ai' | 'optimization') => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'fleet', label: 'Fleet Overview', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Infrastructure', icon: Cpu },
    { id: 'optimization', label: 'ROI Optimization', icon: TrendingDown },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-full bg-slate-950 border-r border-slate-800 z-50 transition-all duration-300
        ${isOpen ? 'w-64 translate-x-0' : 'w-20 -translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 flex items-center gap-3 border-b border-slate-800/50">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-900/40">
              <Database className="w-6 h-6 text-white" />
            </div>
            {isOpen && (
              <div className="flex flex-col">
                <span className="text-lg font-black text-white tracking-tight leading-none">EcoCenter</span>
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mt-1">v2.4 Enterprise</span>
              </div>
            )}
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 space-y-2 mt-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 p-3 rounded-xl transition-all group
                  ${activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'}
                `}
              >
                <item.icon className={`w-5 h-5 shrink-0 ${activeTab === item.id ? 'text-white' : 'group-hover:text-indigo-400'}`} />
                {isOpen && <span className="text-sm font-bold">{item.label}</span>}
                {activeTab === item.id && isOpen && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-slate-800/50 space-y-2">
            <button className="w-full flex items-center gap-4 p-3 rounded-xl text-slate-400 hover:bg-slate-900 hover:text-white transition-all group">
              <Settings className="w-5 h-5 shrink-0 group-hover:text-slate-300" />
              {isOpen && <span className="text-sm font-bold">Settings</span>}
            </button>
            <button className="w-full flex items-center gap-4 p-3 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-all group">
              <LogOut className="w-5 h-5 shrink-0" />
              {isOpen && <span className="text-sm font-bold">Log Out</span>}
            </button>
          </div>

          {/* Status Indicator */}
          {isOpen && (
            <div className="p-4 m-4 bg-slate-900/50 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase">System Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-white tracking-tight">All Nodes Operational</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
