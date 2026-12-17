import React, { useState } from 'react';
import { X, Wifi, Smartphone, Radio, Activity, Download, RefreshCw, CheckCircle2, ShieldCheck, Zap, AlertTriangle } from 'lucide-react';

interface CustomerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerDashboardModal: React.FC<CustomerDashboardModalProps> = ({ isOpen, onClose }) => {
  const [dataAllowanceGB, setDataAllowanceGB] = useState(214);
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleRunDiagnostic = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticResult(null);
    setTimeout(() => {
      setIsDiagnosticRunning(false);
      setDiagnosticResult('All Phased-Array Phase Shifters Nominal. Beam Lock: AON-LEO-108 (C/N = 14.8 dB).');
    }, 1500);
  };

  const handleAddDataAddon = () => {
    setDataAllowanceGB((prev) => prev + 50);
    alert('50 GB High-Speed Orbital Priority Data Add-On Activated successfully.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-silk p-6 sm:p-8 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full border border-silk text-navy-muted hover:text-navy-text hover:bg-black/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-6 border-b border-silk mb-6">
          <div className="w-10 h-10 rounded-full bg-[#0284c7]/10 flex items-center justify-center text-[#0284c7]">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-2xl text-navy-text">Customer Connectivity Terminal</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 font-bold">
                ONLINE • LEO LOCK
              </span>
            </div>
            <p className="font-mono text-xs text-navy-faint">
              Account: AST-IND-984210 • Registered Terminal: AON-TRM-88421
            </p>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-silk">
            <span className="text-navy-faint block uppercase text-[10px]">Active Service</span>
            <span className="font-headline text-lg font-bold text-navy-text block mt-1">
              AeroStream Home 150
            </span>
            <span className="text-emerald-600 font-semibold text-[11px]">₹3,499 / mo (Prepaid Active)</span>
          </div>

          <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-silk">
            <span className="text-navy-faint block uppercase text-[10px]">Remaining High-Speed Quota</span>
            <span className="font-headline text-lg font-bold text-[#0284c7] block mt-1">
              {dataAllowanceGB} GB / 350 GB
            </span>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#0284c7] h-full rounded-full transition-all"
                style={{ width: `${(dataAllowanceGB / 350) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-silk">
            <span className="text-navy-faint block uppercase text-[10px]">Next Billing Cycle</span>
            <span className="font-headline text-lg font-bold text-navy-text block mt-1">
              15 Nov 2026
            </span>
            <span className="text-navy-faint text-[11px]">Auto-Debit via e-Mandate</span>
          </div>
        </div>

        {/* Live Diagnostics & Terminal Telemetry */}
        <div className="glass-panel p-6 rounded-xl border border-silk mb-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-silk">
            <span className="font-headline text-base text-navy-text font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#8b0000] dark:text-red-400" />
              Terminal RF Health & Satellite Tracking
            </span>
            <button
              onClick={handleRunDiagnostic}
              disabled={isDiagnosticRunning}
              className="btn-developer-36 !h-8 text-[11px]"
            >
              {isDiagnosticRunning ? (
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Measuring Link...
                </span>
              ) : (
                <span>Run Diagnostic Sweep</span>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Dish Pointing Elevation</span>
              <span className="font-bold text-navy-text">54.2° (Electronic Steering)</span>
            </div>
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Carrier-to-Noise (C/N)</span>
              <span className="font-bold text-emerald-600">14.8 dB (High SNR)</span>
            </div>
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Gateway Round-Trip</span>
              <span className="font-bold text-[#0284c7]">19.2 ms</span>
            </div>
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Obstructed Sky View</span>
              <span className="font-bold text-navy-text">0.0% (Clear Horizon)</span>
            </div>
          </div>

          {diagnosticResult && (
            <div className="p-3 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-xs text-emerald-700 dark:text-emerald-400">
              {diagnosticResult}
            </div>
          )}
        </div>

        {/* Quick Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-silk">
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddDataAddon}
              className="btn-secondary-36 !h-9 text-xs flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Buy +50 GB Add-on (₹499)</span>
            </button>

            <button
              onClick={() => alert('Tax Invoice #INV-2026-10492 generated with GSTIN breakdown.')}
              className="btn-secondary-36 !h-9 text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Tax Invoice</span>
            </button>
          </div>

          <button onClick={onClose} className="btn-primary-36 !h-9 text-xs">
            <span>Close Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
