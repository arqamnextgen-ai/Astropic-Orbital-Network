import React, { useState } from 'react';
import { Wifi, Smartphone, Cpu, Anchor, Plane, AlertTriangle, CheckCircle2, ArrowRight, Zap, Radio, Sliders } from 'lucide-react';

interface ConnectivityServicesProps {
  onSelectPlan: (planId: string) => void;
}

export const ConnectivityServices: React.FC<ConnectivityServicesProps> = ({ onSelectPlan }) => {
  const [activeCategory, setActiveCategory] = useState<'broadband' | 'd2d' | 'iot' | 'mobility'>('broadband');

  // Interactive Live Link Budget & Speed Diagnostic Simulator
  const [terminalDistanceKm, setTerminalDistanceKm] = useState(550);
  const [elevationAngle, setElevationAngle] = useState(45);
  const [frequencyGhz, setFrequencyGhz] = useState(28.5); // Ka-band

  // Real physical link budget calculations
  // Path Loss FSPL = 20*log10(d) + 20*log10(f) + 92.45
  const fspl = (20 * Math.log10(terminalDistanceKm) + 20 * Math.log10(frequencyGhz) + 92.45).toFixed(1);
  const estimatedLatency = ((terminalDistanceKm / 300) * 2 + 8.5).toFixed(1); // two-way propagation + processing
  const estimatedDownlinkMbps = Math.max(25, Math.min(320, Math.round(300 * Math.sin((elevationAngle * Math.PI) / 180))));

  return (
    <section id="connectivity" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-silk">
          <div>
            <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
              Division A • Master Connectivity Services
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-navy-text font-normal">
              Space-Based Telecommunications Infrastructure
            </h2>
          </div>
          <p className="font-body text-navy-muted max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Uniting high-throughput low Earth orbit broadband, direct-to-smartphone messaging, and massive
            industrial IoT into a single interoperable orchestration layer.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-silk pb-3">
          {[
            { id: 'broadband', label: 'Satellite Broadband', icon: Wifi },
            { id: 'd2d', label: 'Direct-to-Device (D2D)', icon: Smartphone },
            { id: 'iot', label: 'Satellite IoT & Telemetry', icon: Cpu },
            { id: 'mobility', label: 'Maritime & Aviation', icon: Anchor },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-950 font-semibold shadow-sm'
                    : 'text-navy-muted hover:text-navy-text hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0284c7]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Service Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Feature Highlights */}
          <div className="lg:col-span-7 space-y-6">
            {activeCategory === 'broadband' && (
              <div className="space-y-6">
                <div className="glass-panel p-8 rounded-xl border border-silk space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#0284c7] font-semibold tracking-wider uppercase">
                      Next-Gen LEO Phased-Array Broadband
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 font-semibold">
                      3GPP NTN Ready
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl text-navy-text font-normal">
                    Gigabit Orbit-to-Ground Optical & Ka-Band Backhaul
                  </h3>

                  <p className="font-body text-navy-muted text-sm leading-relaxed">
                    Engineered for homes, enterprise hubs, and critical infrastructure situated outside terrestrial
                    fiber footprints. Delivers stable 100–300 Mbps symmetrical downlinks with sub-25ms round-trip latency
                    via dynamic inter-satellite laser handovers.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-silk">
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Peak Downlink</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">Up to 320 Mbps</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Mean LEO Latency</span>
                      <span className="font-headline text-xl text-[#8b0000] dark:text-red-400 font-semibold">
                        18 – 24 ms
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Terminal Form Factor</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">Phased Array</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-panel p-5 rounded-lg border border-silk">
                    <h4 className="font-headline text-base text-navy-text mb-2">Automated Beam Tracking</h4>
                    <p className="font-body text-xs text-navy-muted leading-relaxed">
                      Electronically steered phased-array antennas establish lock with rising LEO spacecraft in 1.4 milliseconds,
                      guaranteeing zero packet drop during orbital transitions.
                    </p>
                  </div>
                  <div className="glass-panel p-5 rounded-lg border border-silk">
                    <h4 className="font-headline text-base text-navy-text mb-2">Dynamic Quality of Service</h4>
                    <p className="font-body text-xs text-navy-muted leading-relaxed">
                      Carrier-grade traffic shaping prioritizes mission-critical VoIP, emergency telemetry, and low-jitter
                      enterprise tunnels over non-real-time downloads.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'd2d' && (
              <div className="space-y-6">
                <div className="glass-panel p-8 rounded-xl border border-silk space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#0284c7] font-semibold tracking-wider uppercase">
                      Standard 3GPP Non-Terrestrial Network (Rel-17/18)
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-blue-600 font-semibold">
                      Unmodified Hardware
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl text-navy-text font-normal">
                    Direct-to-Smartphone Satellite Connectivity & Two-Way SOS
                  </h3>

                  <p className="font-body text-navy-muted text-sm leading-relaxed">
                    Connects unmodified commercial smartphones directly to orbital space stations without requiring custom
                    satellite phones or external dish antennas. Enables seamless failover to space whenever cellular towers
                    are out of reach.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-silk">
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Compatible Devices</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">5G NTN Smartphones</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">SOS Transit Time</span>
                      <span className="font-headline text-xl text-[#0284c7] font-semibold">&lt; 3 Seconds</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Frequency Bands</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">L & S Band / Mid-Band</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="glass-panel p-5 rounded-lg border border-silk">
                    <h4 className="font-headline text-base text-navy-text mb-2">Emergency Dispatch Protocol</h4>
                    <p className="font-body text-xs text-navy-muted leading-relaxed">
                      Coordinates with civil emergency responders and SAR beacons globally, relaying GPS coordinates,
                      medical status tags, and distress signals over resilient orbital hops.
                    </p>
                  </div>
                  <div className="glass-panel p-5 rounded-lg border border-silk">
                    <h4 className="font-headline text-base text-navy-text mb-2">Operator Roaming Handshake</h4>
                    <p className="font-body text-xs text-navy-muted leading-relaxed">
                      Standardized IMSI routing enables domestic mobile network operators (MNOs) to extend coverage to dead
                      zones through authorized ASTROPIC orbital partner gateways.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'iot' && (
              <div className="space-y-6">
                <div className="glass-panel p-8 rounded-xl border border-silk space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#0284c7] font-semibold tracking-wider uppercase">
                      Industrial Ultra-Low Power Satellite IoT
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-purple-500/10 text-purple-600 font-semibold">
                      10-Year Battery Life
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl text-navy-text font-normal">
                    Planetary Telemetry Ingestion for Sensors, Energy & Logistics
                  </h3>

                  <p className="font-body text-navy-muted text-sm leading-relaxed">
                    Designed for remote environmental probes, ocean buoys, cross-continental cargo freight, agricultural soil
                    sensors, and pipeline monitoring stations. Transmits periodic encrypted telemetry packets directly to orbit.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-silk">
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Sensor Protocol</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">NB-IoT / LoRaWAN Space</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Packet Latency</span>
                      <span className="font-headline text-xl text-navy-text font-semibold">Under 15 mins</span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-navy-faint block uppercase">Max Message Size</span>
                      <span className="font-headline text-xl text-[#0284c7] font-semibold">512 Bytes / Packet</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'mobility' && (
              <div className="space-y-6">
                <div className="glass-panel p-8 rounded-xl border border-silk space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#0284c7] font-semibold tracking-wider uppercase">
                      High-Throughput Global Transport
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-600 font-semibold">
                      Aero & Oceanic Gimbals
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl text-navy-text font-normal">
                    Maritime Merchant Vessels & Commercial In-Flight WiFi
                  </h3>

                  <p className="font-body text-navy-muted text-sm leading-relaxed">
                    Continuous connectivity across trans-oceanic flight corridors and deep-sea trade routes where terrestrial
                    antennas are entirely absent. Multi-satellite tracking maintains seamless 150+ Mbps streaming on aircraft and ships.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Link-Budget & Ephemeris Calculator */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-6 rounded-xl border border-silk sticky top-24 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-silk mb-5">
                <span className="font-mono text-xs uppercase text-navy-text font-semibold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#8b0000] dark:text-red-400" />
                  Terminal Link Budget Estimator
                </span>
                <span className="font-mono text-[10px] text-navy-faint">PHYSICS ENGINE</span>
              </div>

              {/* Sliders */}
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-navy-muted">Orbital Slant Distance</span>
                    <span className="font-bold text-[#0284c7]">{terminalDistanceKm} km</span>
                  </div>
                  <input
                    type="range"
                    min="350"
                    max="1200"
                    step="25"
                    value={terminalDistanceKm}
                    onChange={(e) => setTerminalDistanceKm(Number(e.target.value))}
                    className="w-full accent-[#0284c7]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-navy-muted">Ground Elevation Angle</span>
                    <span className="font-bold text-[#8b0000] dark:text-red-400">{elevationAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="90"
                    step="5"
                    value={elevationAngle}
                    onChange={(e) => setElevationAngle(Number(e.target.value))}
                    className="w-full accent-[#8b0000]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5">
                    <span className="text-navy-muted">Carrier Frequency (Band)</span>
                    <span className="font-bold text-navy-text">{frequencyGhz} GHz (Ka-Band)</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[
                      { label: 'Ku (14 GHz)', val: 14.2 },
                      { label: 'Ka (28.5 GHz)', val: 28.5 },
                      { label: 'Optical (193 THz)', val: 193.0 },
                    ].map((b) => (
                      <button
                        key={b.label}
                        onClick={() => setFrequencyGhz(b.val)}
                        className={`text-[10px] font-mono py-1 rounded border ${
                          frequencyGhz === b.val
                            ? 'bg-[#0284c7]/10 border-[#0284c7] text-[#0284c7] font-bold'
                            : 'border-silk text-navy-muted hover:bg-black/5'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Calculated Outputs */}
              <div className="mt-6 pt-5 border-t border-silk space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center py-1">
                  <span className="text-navy-muted">Free-Space Path Loss (FSPL)</span>
                  <span className="font-semibold text-navy-text">{fspl} dB</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-navy-muted">Round-Trip Propagation Delay</span>
                  <span className="font-semibold text-[#8b0000] dark:text-red-400">{estimatedLatency} ms</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-navy-muted">Estimated User Downlink</span>
                  <span className="font-bold text-[#0284c7]">{estimatedDownlinkMbps} Mbps</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-navy-muted">Bit Error Rate (BER)</span>
                  <span className="font-mono text-emerald-600 font-semibold">&lt; 10⁻⁹ (FEC 5/6)</span>
                </div>
              </div>

              <button
                onClick={() => onSelectPlan('broadband')}
                className="w-full btn-primary-36 mt-6 justify-center !h-10 text-xs"
              >
                <span>View Compatible Plans & Hardware</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
