import React, { useState } from 'react';
import { Radio, MapPin, Server } from 'lucide-react';

export const SpaceInfrastructure: React.FC = () => {
  const [selectedStation, setSelectedStation] = useState<'ladakh' | 'svalbard' | 'atacama' | 'hawaii'>('ladakh');

  const stations = {
    ladakh: {
      name: 'Ladakh High-Altitude Gateway',
      region: 'Himalayan Plateau, India (4,500m AMSL)',
      antennas: '4x 7.5m Ka-band Radomes & Dual Free-Space Optical Laser Receivers',
      telemetry: 'Zero cloud atmospheric opacity, direct Indian Ocean orbital coverage',
      throughput: '160 Gbps Dedicated Fiber Backhaul to Mumbai Tier-IV IX',
    },
    svalbard: {
      name: 'Svalbard Arctic Tracking Station',
      region: 'Spitsbergen, Norway (78°N Arctic Circle)',
      antennas: '6x Full-Motion Tracking Antennas (Polar Orbital Intercept)',
      telemetry: '14 out of 14 daily polar orbits tracked with zero blackout windows',
      throughput: 'Dual Trans-Arctic Subsea Fiber Rings',
    },
    atacama: {
      name: 'Atacama Laser Facility',
      region: 'Atacama Desert, Chile (5,050m AMSL)',
      antennas: '3x Optical Ground Transceivers (1550nm Photon Counter)',
      telemetry: 'Sub-arcsecond adaptive optics laser beam steering',
      throughput: 'Direct Pan-American Research Optical Transit',
    },
    hawaii: {
      name: 'Hawaii Pacific Teleport',
      region: 'Oahu, Hawaii (Pacific Basin)',
      antennas: '5x C/Ku/Ka Multi-Band Deep Dish Antennas',
      telemetry: 'Trans-Pacific aviation and maritime container fleet gateway',
      throughput: 'Multi-Terabit Trans-Pacific Subsea Cable Interconnect',
    },
  };

  const current = stations[selectedStation];

  return (
    <section id="space-infra" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-silk">
          <div>
            <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
              Division E • Space & Ground Infrastructure
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-navy-text font-normal">
              Earth Gateways & Optical Ground Segments
            </h2>
          </div>
          <p className="font-body text-navy-muted max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            High-altitude optical transceiver domes, deep-space radomes, and high-capacity carrier-neutral
            terrestrial gateways orchestrating planetary traffic injection.
          </p>
        </div>

        {/* Visual Hero Feature with Gateway Image */}
        <div className="relative rounded-2xl overflow-hidden border border-silk shadow-lg mb-12">
          <img
            src="/assets/ground-gateway.jpg"
            alt="Astropic Orbital Ground Gateway Station"
            className="w-full h-[380px] sm:h-[460px] object-cover object-center filter brightness-95"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent pointer-events-none" />

          {/* Interactive Floating Hotspots on Gateway Image */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#38bdf8] block font-bold">
                Operational Ground Segment
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-white">
                {current.name}
              </h3>
              <p className="font-body text-slate-300 text-xs sm:text-sm max-w-lg mt-1">
                {current.region}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['ladakh', 'svalbard', 'atacama', 'hawaii'] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedStation(key)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-all ${
                    selectedStation === key
                      ? 'bg-[#8b0000] text-white font-bold shadow-md'
                      : 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-md'
                  }`}
                >
                  {key.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Station Telemetry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
          <div className="glass-panel p-5 rounded-xl border border-silk">
            <span className="text-navy-faint block uppercase text-[10px] mb-1">Antenna Array Hardware</span>
            <span className="font-bold text-navy-text block text-sm">{current.antennas}</span>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-silk">
            <span className="text-navy-faint block uppercase text-[10px] mb-1">Atmospheric Telemetry</span>
            <span className="font-bold text-[#0284c7] block text-sm">{current.telemetry}</span>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-silk">
            <span className="text-navy-faint block uppercase text-[10px] mb-1">Terrestrial Backhaul Capacity</span>
            <span className="font-bold text-[#8b0000] dark:text-red-400 block text-sm">
              {current.throughput}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
