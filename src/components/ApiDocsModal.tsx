import React, { useState } from 'react';
import { X, Code2, Terminal, Copy, Check, ShieldCheck, ArrowRight } from 'lucide-react';

interface ApiDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApiDocsModal: React.FC<ApiDocsModalProps> = ({ isOpen, onClose }) => {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEndpoint(id);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const sampleJson = `{
  "status": "success",
  "request_id": "req_aon_948194",
  "telemetry": {
    "constellation": "AON_LEO_DELTA_53",
    "propagated_epoch": "2026-10-16T14:28:00Z",
    "visible_satellites": [
      {
        "norad_id": 98401,
        "name": "AON-108",
        "altitude_km": 549.82,
        "elevation_deg": 64.3,
        "azimuth_deg": 142.1,
        "doppler_shift_khz": -1.82,
        "optical_isl_lock": true,
        "downlink_capacity_mbps": 318.4
      }
    ]
  }
}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-silk p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full border border-silk text-navy-muted hover:text-navy-text hover:bg-black/5"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-6 border-b border-silk mb-6">
          <div className="w-10 h-10 rounded-full bg-[#0284c7]/10 flex items-center justify-center text-[#0284c7]">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-headline text-2xl text-navy-text">AON Developer API Specification</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0284c7]/10 text-[#0284c7] font-bold border border-[#0284c7]/30">
                v1.2 REST & WebSocket
              </span>
            </div>
            <p className="font-mono text-xs text-navy-faint">
              Standardized programmatic interface for orbital propagation, link budgeting, and telecom recharge
            </p>
          </div>
        </div>

        {/* Endpoints List */}
        <div className="space-y-4 font-mono text-xs mb-6">
          <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#0284c7] text-white">GET</span>
              <span className="text-navy-text font-bold">/v1/orbital/ephemeris</span>
              <span className="text-navy-faint text-[11px] hidden sm:inline">— Real-time SGP4 orbital parameters</span>
            </div>
            <button
              onClick={() => handleCopy('https://api.astropic.orbital/v1/orbital/ephemeris', 'eph')}
              className="p-1 rounded text-navy-faint hover:text-navy-text"
            >
              {copiedEndpoint === 'eph' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#8b0000] text-white">POST</span>
              <span className="text-navy-text font-bold">/v1/billing/recharge</span>
              <span className="text-navy-faint text-[11px] hidden sm:inline">— Idempotent terminal recharge</span>
            </div>
            <button
              onClick={() => handleCopy('https://api.astropic.orbital/v1/billing/recharge', 'rec')}
              className="p-1 rounded text-navy-faint hover:text-navy-text"
            >
              {copiedEndpoint === 'rec' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-600 text-white">WSS</span>
              <span className="text-navy-text font-bold">/v1/telemetry/stream</span>
              <span className="text-navy-faint text-[11px] hidden sm:inline">— 60 Hz live ISL laser packet bus</span>
            </div>
            <button
              onClick={() => handleCopy('wss://api.astropic.orbital/v1/telemetry/stream', 'stream')}
              className="p-1 rounded text-navy-faint hover:text-navy-text"
            >
              {copiedEndpoint === 'stream' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Code Example Block */}
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs font-mono text-navy-faint mb-2">
            <span>Sample JSON Telemetry Response</span>
            <span className="text-[#0284c7]">application/json</span>
          </div>
          <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto border border-silk">
            <code>{sampleJson}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-silk">
          <span className="font-mono text-xs text-navy-faint flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Bearer Token Authentication (mTLS Enforced)
          </span>
          <button onClick={onClose} className="btn-primary-36 !h-9 text-xs">
            <span>Close Docs</span>
          </button>
        </div>
      </div>
    </div>
  );
};
