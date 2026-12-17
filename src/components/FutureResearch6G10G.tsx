import React, { useState } from 'react';
import { Cpu, AlertCircle, BookOpen, Layers, CheckCircle2, ChevronRight, Compass, Sparkles } from 'lucide-react';

interface GenerationData {
  generation: string;
  officialTitle: string;
  status: 'Recognized Standard Framework' | 'Speculative Research Track' | 'Long-Term Theoretical Horizon';
  statusColor: string;
  standardBody: string;
  frequencyBands: string;
  satelliteRole: string;
  coreThemes: string[];
  scientificUncertainties: string[];
  simulationTools: string;
}

export const FutureResearch6G10G: React.FC = () => {
  const [selectedGen, setSelectedGen] = useState<string>('6G');

  const generations: GenerationData[] = [
    {
      generation: '6G',
      officialTitle: 'ITU IMT-2030 Standard Framework',
      status: 'Recognized Standard Framework',
      statusColor: 'text-emerald-700 bg-emerald-500/10 border-emerald-500/30',
      standardBody: 'ITU-R IMT-2030 / 3GPP Rel-20 / ETSI',
      frequencyBands: 'Sub-THz (100–300 GHz) & Mid-Band (7–15 GHz)',
      satelliteRole: 'Unified 3D non-terrestrial network (NTN) integration native to the radio access network (RAN)',
      coreThemes: [
        'AI-Native Air Interface & Deep PHY Layer Autoencoders',
        'Integrated Sensing and Communication (ISAC) using radar waveforms',
        'Ubiquitous 3D Coverage spanning space, stratosphere, and deep ocean',
        'Extreme Reliability & Microsecond Ultra-Low Latency',
      ],
      scientificUncertainties: [
        'Atmospheric absorption attenuation in sub-THz spectrum windows',
        'Hardware power dissipation in massive MIMO active antenna arrays on spacecraft',
        'Doppler compensation at high orbital velocities during sub-THz transmission',
      ],
      simulationTools: 'AON IMT-2030 Beam Ray-Tracer, 3GPP 38.811 NTN Channel Model',
    },
    {
      generation: '7G',
      officialTitle: '7G Future Concepts — Experimental Research',
      status: 'Speculative Research Track',
      statusColor: 'text-amber-700 bg-amber-500/10 border-amber-500/30',
      standardBody: 'Speculative Academic Research / No Official Standard',
      frequencyBands: 'Optical Wireless, Visible Light Communication (VLC), High-THz',
      satelliteRole: 'Fully autonomous self-healing satellite mesh with dynamic swarm geometry',
      coreThemes: [
        'Autonomous Network Orchestration via multi-agent reinforcement learning',
        'Space-Air-Ground-Sea Hyper-Converged Routing topologies',
        'Holographic Communication & Multi-Sensory Data Transport',
        'Zero-Energy Backscatter Sensors communicating with orbital constellations',
      ],
      scientificUncertainties: [
        'Theoretical limits of distributed consensus in high-latency interplanetary mesh',
        'Optical turbulence distortion through tropospheric thermal gradients',
        'Autonomous fault mitigation without terrestrial ground intervention',
      ],
      simulationTools: 'AON Swarm Kinematics Engine, Multi-Agent Orbital Simulator',
    },
    {
      generation: '8G',
      officialTitle: '8G Future Concepts — Long-Term Exploration',
      status: 'Speculative Research Track',
      statusColor: 'text-purple-700 bg-purple-500/10 border-purple-500/30',
      standardBody: 'Speculative Academic Research / No Official Standard',
      frequencyBands: 'Optical Photon Coherence & Free-Space Quantum Channels',
      satelliteRole: 'Space-Based Quantum Key Distribution (QKD) & Entanglement Swapping Nodes',
      coreThemes: [
        'Distributed Orbital Cognitive Intelligence with on-orbit neuromorphic compute',
        'Quantum-Secured Planetary Telecommunications Backbone',
        'Brain-Computer Interface (BCI) ultra-low-jitter synchronization',
        'Energy-Harvesting Self-Sustaining Constellations',
      ],
      scientificUncertainties: [
        'Quantum decoherence in low Earth orbit radiation environments',
        'Atmospheric scattering of single-photon quantum state pulses',
        'Extreme thermal fluctuation impacts on quantum optical cavities',
      ],
      simulationTools: 'AON Bloch Sphere Channel Propagator, Photonic Link Budgeter',
    },
    {
      generation: '9G',
      officialTitle: '9G Horizon — Speculative Communications Research',
      status: 'Long-Term Theoretical Horizon',
      statusColor: 'text-blue-700 bg-blue-500/10 border-blue-500/30',
      standardBody: 'Pure Theoretical Research / Hypothetical Model',
      frequencyBands: 'Unified Spacetime Tensor Modulation / Deep Vacuum Optical',
      satelliteRole: 'Inter-Planetary Relay Stations (Earth-Moon-Mars Lagrange Points)',
      coreThemes: [
        'Communication-Computing Convergence (Compute-as-a-Network)',
        'Delay-Tolerant High-Bandwidth Deep Space Transport Protocol',
        'Planetary-Scale Bio-Integrated Communication Meshes',
        'Gravitational Deflection Compensation in Deep Space Laser Links',
      ],
      scientificUncertainties: [
        'Relativistic light-time delays across astronomical units (AU)',
        'Orbital ephemeris drift across multi-body Lagrange points (L1, L2, L4, L5)',
        'Scalability of distributed state storage in non-synchronous cosmos',
      ],
      simulationTools: 'AON Lagrange Trajectory & Spacetime Relativistic Sim',
    },
    {
      generation: '10G',
      officialTitle: '10G Horizon — Long-Term Network Science',
      status: 'Long-Term Theoretical Horizon',
      statusColor: 'text-rose-700 bg-rose-500/10 border-rose-500/30',
      standardBody: 'Pure Theoretical Research / Hypothetical Model',
      frequencyBands: 'Coherent Gravitational-Aided & Sub-Atomic Wavefront Models',
      satelliteRole: 'Autonomous Heliospheric Communication Grid',
      coreThemes: [
        'Interplanetary Autonomous Network Science across the Solar System',
        'Universal Energy-Information Dual Transport Models',
        'Coherent Multi-Dimensional Information Theory beyond Shannon Limits',
        'Astro-Engineering Telecommunication Grid Architecture',
      ],
      scientificUncertainties: [
        'Solar wind plasma interference in interplanetary communication trunks',
        'Cosmic ray single-event upsets in deep space optical transceivers',
        'Multi-decade technological obsolescence in deep space probes',
      ],
      simulationTools: 'AON Heliospheric Network Science Sandbox',
    },
  ];

  const currentGen = generations.find((g) => g.generation === selectedGen) || generations[0];

  return (
    <section id="research-lab" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-silk">
          <div>
            <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
              Division D • Future Telecommunications Research (6G–10G)
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-navy-text font-normal">
              From IMT-2030 Standards to Deep Space Horizons
            </h2>
          </div>
          <p className="font-body text-navy-muted max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Rigorous epistemological demarcation: Officially recognized standardization tracks (6G) are strictly
            differentiated from exploratory scientific hypotheses (7G through 10G).
          </p>
        </div>

        {/* Epistemological Labeling Warning Banner */}
        <div className="mb-10 p-4 rounded-xl border border-silk glass-panel flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#8b0000] dark:text-red-400 shrink-0 mt-0.5" />
          <div className="text-xs font-mono text-navy-muted leading-relaxed">
            <strong className="text-navy-text font-bold block mb-0.5 uppercase tracking-wider">
              Scientific Integrity Guideline (Section 22–27 Directive)
            </strong>
            Only 6G is associated with the ITU IMT-2030 framework and ongoing 3GPP work. 7G, 8G, 9G, and 10G
            represent hypothetical research tracks and computational thought experiments. Astropic Orbital Network
            does not fabricate speed targets or claim commercial readiness for post-6G generations.
          </div>
        </div>

        {/* Generation Selectors */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-silk pb-3">
          {generations.map((gen) => (
            <button
              key={gen.generation}
              onClick={() => setSelectedGen(gen.generation)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono tracking-wider transition-all ${
                selectedGen === gen.generation
                  ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-950 font-bold shadow-md'
                  : 'text-navy-muted hover:text-navy-text hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span className="font-headline text-sm font-semibold">{gen.generation}</span>
              <span className="text-[10px] opacity-75">
                {gen.generation === '6G' ? 'IMT-2030' : 'Research'}
              </span>
            </button>
          ))}
        </div>

        {/* Active Generation Detail Card */}
        <div className="glass-panel p-8 rounded-2xl border border-silk space-y-8 shadow-sm">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-silk">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-headline text-3xl font-semibold text-navy-text">
                  {currentGen.generation} Research Track
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${currentGen.statusColor}`}>
                  {currentGen.status}
                </span>
              </div>
              <h3 className="font-body text-base text-navy-muted">{currentGen.officialTitle}</h3>
            </div>

            <div className="text-left sm:text-right font-mono text-xs">
              <span className="text-navy-faint block uppercase text-[10px]">Standardization Status</span>
              <span className="text-navy-text font-bold">{currentGen.standardBody}</span>
            </div>
          </div>

          {/* Technical Deep Dive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Core Research Hypotheses */}
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase text-[#0284c7] font-bold tracking-wider block flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Core Architectural Themes
              </span>
              <ul className="space-y-3">
                {currentGen.coreThemes.map((theme, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-navy-text leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Identified Scientific Uncertainties & Physics Limits */}
            <div className="space-y-4">
              <span className="font-mono text-xs uppercase text-[#8b0000] dark:text-red-400 font-bold tracking-wider block flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Known Uncertainties & Physical Limits
              </span>
              <ul className="space-y-3">
                {currentGen.scientificUncertainties.map((unc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-navy-muted leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8b0000] dark:bg-red-400 shrink-0 mt-1.5" />
                    <span>{unc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Spectrum & Space Integration Strip */}
          <div className="p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-silk grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Spectrum Bands Under Study</span>
              <span className="font-semibold text-navy-text">{currentGen.frequencyBands}</span>
            </div>
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Space Network Architecture</span>
              <span className="font-semibold text-[#0284c7]">{currentGen.satelliteRole}</span>
            </div>
            <div>
              <span className="text-navy-faint block text-[10px] uppercase">Validated Simulation Engine</span>
              <span className="font-semibold text-[#8b0000] dark:text-red-400">{currentGen.simulationTools}</span>
            </div>
          </div>
        </div>

        {/* Comparative 6G–10G Master Matrix (Section 27 Mandatory) */}
        <div className="mt-16 glass-panel rounded-xl border border-silk p-6 overflow-x-auto">
          <div className="flex items-center justify-between pb-4 border-b border-silk mb-4">
            <span className="font-headline text-lg text-navy-text font-semibold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0284c7]" />
              Comparative Telecommunications Generation Matrix (6G–10G)
            </span>
            <span className="font-mono text-[10px] text-navy-faint">
              UPDATED: 2026 ITU-R / ACADEMIC AUDIT
            </span>
          </div>

          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-silk text-navy-faint uppercase text-[10px]">
                <th className="py-2.5 px-3">Generation</th>
                <th className="py-2.5 px-3">Standard Status</th>
                <th className="py-2.5 px-3">Primary Medium</th>
                <th className="py-2.5 px-3">Orbital Role</th>
                <th className="py-2.5 px-3">Maturity Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-silk">
              {generations.map((g) => (
                <tr key={g.generation} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td className="py-3 px-3 font-bold text-navy-text font-headline text-sm">{g.generation}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] ${g.statusColor}`}>
                      {g.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-navy-muted">{g.frequencyBands}</td>
                  <td className="py-3 px-3 text-[#0284c7]">{g.satelliteRole}</td>
                  <td className="py-3 px-3 font-semibold text-navy-text">
                    {g.generation === '6G' ? 'TRL 4–6 (Prototyping)' : 'TRL 1–2 (Hypothesis)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
