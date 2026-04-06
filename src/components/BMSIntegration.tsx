import React, { useState } from 'react';
import { X, Shield, Terminal, CheckCircle2, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

interface BMSIntegrationProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectionSuccess: () => void;
}

export const BMSIntegration: React.FC<BMSIntegrationProps> = ({ isOpen, onClose, onConnectionSuccess }) => {
  const [step, setStep] = useState<'idle' | 'connecting' | 'success'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  const connect = () => {
    setStep('connecting');
    const messages = [
      "Initializing secure handshake...",
      "Authenticating with BACnet gateway...",
      "Mapping Modbus registers...",
      "Fetching real-time PUE telemetry...",
      "Synchronizing global facility nodes..."
    ];

    messages.forEach((msg, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, `> ${msg}`]);
        if (i === messages.length - 1) {
          setTimeout(() => {
            setStep('success');
            onConnectionSuccess();
          }, 1000);
        }
      }, (i + 1) * 800);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-emerald-400" />
            <div>
              <h2 className="text-lg font-bold text-white">BMS Integration</h2>
              <p className="text-xs text-slate-400">Secure Industrial Gateway</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {step === 'idle' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                <Terminal className="w-8 h-8 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h3 className="text-white font-bold">Ready to Connect</h3>
                <p className="text-sm text-slate-400">Establish a secure tunnel to your Building Management System for live telemetry.</p>
              </div>
              <button 
                onClick={connect}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors"
              >
                Establish Connection
              </button>
            </div>
          )}

          {step === 'connecting' && (
            <div className="space-y-4">
              <div className="bg-slate-950 rounded-xl p-4 font-mono text-[10px] text-emerald-400 h-48 overflow-y-auto border border-slate-800">
                {logs.map((log, i) => <div key={i} className="mb-1">{log}</div>)}
                <div className="animate-pulse">_</div>
              </div>
              <div className="flex items-center justify-center gap-2 text-emerald-400 text-sm font-bold">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                Connecting to Industrial Network...
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center space-y-6 py-4">
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-12 h-12 text-white" />
              </motion.div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">System Live</h3>
                <p className="text-sm text-slate-400">Telemetry stream established. Dashboard is now receiving real-time mechanical data.</p>
              </div>
              <button 
                onClick={onClose}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-colors border border-slate-700"
              >
                Return to Dashboard
              </button>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-950/50 border-t border-slate-800 flex items-center gap-2">
           <AlertTriangle className="w-4 h-4 text-amber-500" />
           <p className="text-[10px] text-slate-500">Ensure your VPN tunnel is active before attempting connection.</p>
        </div>
      </motion.div>
    </div>
  );
};
