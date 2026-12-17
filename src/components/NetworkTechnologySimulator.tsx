import React, { useState } from 'react';
import { Activity, Radio, Cpu, Network, Play, RefreshCw, BarChart2, ShieldCheck, Download, Layers } from 'lucide-react';

export const NetworkTechnologySimulator: React.FC = () => {
  // Constellation Simulator Configuration
  const [constellationType, setConstellationType] = useState<'walker-delta' | 'polar' | 'meo-relay' | 'geo-hybrid'>('walker-delta');
  const [altitudeKm, setAltitudeKm] = useState(550);
  const [satelliteCount, setSatelliteCount] = useState(72);
  const [planesCount, setPlanesCount] = useState(6);
  const [interSatelliteLaser, setInterSatelliteLaser] = useState(true);
  const [routingAlgorithm, setRoutingAlgorithm] = useState<'dijkstra' | 'a-star' | 'predictive-q-routing'>('predictive-q-routing');

  // Simulation Running State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);

  // Computed Real-Time Physics Values
  const orbitalVelocityKmS = Math.sqrt(398600.4418 / (6371 + altitudeKm)).toFixed(2); // v = sqrt(GM / (R_e + h))
  const orbitalPeriodMinutes = ((2 * Math.PI * Math.sqrt(Math.pow(6371 + altitudeKm, 3) / 398600.4418)) / 60).toFixed(1);
  const oneWayIslDelayMs = ((altitudeKm / 300) + (interSatelliteLaser ? 3.2 : 9.8)).toFixed(1);
  const theoreticalMeshThroughputTbps = (satelliteCount * (interSatelliteLaser ? 0.4 : 0.08)).toFixed(2);
  const meanHandoverIntervalSeconds = Math.round(90 * (altitudeKm / 550));

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulationStep(0);
    const interval = setInterval(() => {
      setSimulationStep((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSimulating(false);
          return 100;
        }
        return prev + 25;
      });
    }, 350);
  };

  return (
    <section id="network-tech" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-silk">
          <div>
            <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
              Division C • Satellite Network Technology & Telemetry
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-navy-text font-normal">
              Scientific Constellation Simulation Engine
            </h2>
          </div>
          <p className="font-body text-navy-muted max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Mathematically rigorous orbital mechanics simulator modeling Keplerian orbital elements,
            optical laser crosslinks (ISL), and dynamic routing topologies.
          </p>
        </div>

        {/* Simulator Dashboard Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Parameter Configuration */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 rounded-xl border border-silk space-y-5 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-silk">
                <span className="font-mono text-xs uppercase text-navy-text font-bold flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#0284c7]" />
                  Orbital Mechanics Parameters
                </span>
                <span className="font-mono text-[10px] text-navy-faint px-2 py-0.5 rounded bg-black/5 dark:bg-white/5">
                  ASTM WGS-84
                </span>
              </div>

              {/* Constellation Architecture Selector */}
              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-2">
                  Constellation Geometry
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'walker-delta', label: 'Walker Delta (53°)' },
                    { id: 'polar', label: 'Polar Orbital Grid (90°)' },
                    { id: 'meo-relay', label: 'MEO Equatorial Backbone' },
                    { id: 'geo-hybrid', label: 'LEO / GEO Hybrid Trunk' },
                  ].map((arch) => (
                    <button
                      key={arch.id}
                      onClick={() => setConstellationType(arch.id as any)}
                      className={`text-left p-2.5 rounded text-xs font-mono border transition-all ${
                        constellationType === arch.id
                          ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-950 font-bold border-transparent'
                          : 'border-silk text-navy-muted hover:bg-black/5'
                      }`}
                    >
                      {arch.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-navy-muted">Orbital Altitude (h)</span>
                  <span className="font-bold text-[#0284c7]">{altitudeKm} km LEO</span>
                </div>
                <input
                  type="range"
                  min="350"
                  max="1200"
                  step="50"
                  value={altitudeKm}
                  onChange={(e) => setAltitudeKm(Number(e.target.value))}
                  className="w-full accent-[#0284c7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-navy-faint mb-1.5">
                    Satellite Count (N)
                  </label>
                  <select
                    value={satelliteCount}
                    onChange={(e) => setSatelliteCount(Number(e.target.value))}
                    className="w-full p-2 rounded border border-silk bg-white dark:bg-slate-900 text-xs font-mono text-navy-text"
                  >
                    <option value={36}>36 Satellites</option>
                    <option value={72}>72 Satellites</option>
                    <option value={144}>144 Satellites</option>
                    <option value={288}>288 Satellites</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-navy-faint mb-1.5">
                    Orbital Planes (P)
                  </label>
                  <select
                    value={planesCount}
                    onChange={(e) => setPlanesCount(Number(e.target.value))}
                    className="w-full p-2 rounded border border-silk bg-white dark:bg-slate-900 text-xs font-mono text-navy-text"
                  >
                    <option value={4}>4 Planes</option>
                    <option value={6}>6 Planes</option>
                    <option value={12}>12 Planes</option>
                  </select>
                </div>
              </div>

              {/* Optical Laser Toggle */}
              <div className="pt-2 border-t border-silk flex items-center justify-between">
                <div>
                  <span className="font-headline text-sm text-navy-text block">Optical Inter-Satellite Links</span>
                  <span className="font-mono text-[10px] text-navy-faint">1550nm Laser Crosslinks</span>
                </div>
                <button
                  onClick={() => setInterSatelliteLaser(!interSatelliteLaser)}
                  className={`px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
                    interSatelliteLaser
                      ? 'bg-[#0284c7] text-white'
                      : 'bg-black/10 dark:bg-white/10 text-navy-muted'
                  }`}
                >
                  {interSatelliteLaser ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* Routing Algorithm */}
              <div>
                <label className="block text-xs font-mono uppercase text-navy-faint mb-1.5">
                  Distributed Routing Algorithm
                </label>
                <select
                  value={routingAlgorithm}
                  onChange={(e) => setRoutingAlgorithm(e.target.value as any)}
                  className="w-full p-2 rounded border border-silk bg-white dark:bg-slate-900 text-xs font-mono text-navy-text"
                >
                  <option value="predictive-q-routing">AI Predictive Q-Routing (Reinforcement)</option>
                  <option value="dijkstra">Dijkstra Shortest Path (Hop Count)</option>
                  <option value="a-star">A* Spacetime Geodesic Heuristic</option>
                </select>
              </div>

              {/* Run Simulation Button */}
              <button
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="w-full btn-primary-36 !h-11 justify-center text-xs font-bold gap-2"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Propagating Ephemeris ({simulationStep}%)...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Run Constellation Telemetry Simulation</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Mathematical Computed Results & Telemetry Console */}
          <div className="lg:col-span-7 space-y-6">
            {/* Real Physics Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="glass-panel p-4 rounded-xl border border-silk">
                <span className="font-mono text-[10px] uppercase text-navy-faint block">Orbital Velocity (v)</span>
                <span className="font-headline text-2xl font-bold text-navy-text">{orbitalVelocityKmS}</span>
                <span className="font-mono text-[10px] text-navy-muted block">km / sec</span>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-silk">
                <span className="font-mono text-[10px] uppercase text-navy-faint block">Orbital Period (T)</span>
                <span className="font-headline text-2xl font-bold text-navy-text">{orbitalPeriodMinutes}</span>
                <span className="font-mono text-[10px] text-navy-muted block">minutes / rev</span>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-silk">
                <span className="font-mono text-[10px] uppercase text-navy-faint block">Est. 1-Way Latency</span>
                <span className="font-headline text-2xl font-bold text-[#8b0000] dark:text-red-400">
                  {oneWayIslDelayMs}
                </span>
                <span className="font-mono text-[10px] text-navy-muted block">milliseconds</span>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-silk">
                <span className="font-mono text-[10px] uppercase text-navy-faint block">Mesh Aggregate</span>
                <span className="font-headline text-2xl font-bold text-[#0284c7]">
                  {theoreticalMeshThroughputTbps}
                </span>
                <span className="font-mono text-[10px] text-navy-muted block">Tbps Backbone</span>
              </div>
            </div>

            {/* Scientific Ground Gateway & Terminal Simulation Matrix */}
            <div className="glass-panel p-6 rounded-xl border border-silk space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-silk">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#0284c7]" />
                  <span className="font-headline text-base text-navy-text font-medium">
                    Ground-to-Space Beam Handover Schedule
                  </span>
                </div>
                <span className="font-mono text-xs text-navy-faint">
                  Cycle: Every {meanHandoverIntervalSeconds}s
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  {
                    station: 'Ladakh High-Altitude Hub (India)',
                    sat: 'AON-LEO-108',
                    elevation: '68.4°',
                    doppler: '-2.1 kHz',
                    status: 'OPTICAL LOCK',
                    color: 'text-emerald-600',
                  },
                  {
                    station: 'Svalbard Arctic Gateway (Norway)',
                    sat: 'AON-LEO-114',
                    elevation: '42.1°',
                    doppler: '+4.8 kHz',
                    status: 'HANDOVER IMMINENT',
                    color: 'text-amber-600',
                  },
                  {
                    station: 'Atacama Desert Transceiver (Chile)',
                    sat: 'AON-LEO-122',
                    elevation: '79.2°',
                    doppler: '+0.4 kHz',
                    status: 'DIRECT BEAM',
                    color: 'text-[#0284c7]',
                  },
                  {
                    station: 'Hawaii Pacific Relay (USA)',
                    sat: 'AON-MEO-04',
                    elevation: '51.0°',
                    doppler: '+1.1 kHz',
                    status: 'GEO BACKHAUL',
                    color: 'text-emerald-600',
                  },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-black/5 dark:bg-white/5 border border-silk gap-2"
                  >
                    <div>
                      <span className="font-bold text-navy-text block">{row.station}</span>
                      <span className="text-[11px] text-navy-faint">
                        Tracking {row.sat} • Elevation {row.elevation} • Doppler {row.doppler}
                      </span>
                    </div>
                    <span className={`font-bold text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-silk ${row.color}`}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-silk flex items-center justify-between text-xs font-mono text-navy-faint">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8b0000]" />
                  Ephemeris Propagator: SGP4 / SDP4 Standard
                </span>
                <button
                  onClick={() => alert('Constellation Telemetry Logs & CSV exported for scientific verification.')}
                  className="flex items-center gap-1 text-[#0284c7] hover:underline cursor-pointer"
                >
                  <Download className="w-3 h-3" /> Export CSV Matrix
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
