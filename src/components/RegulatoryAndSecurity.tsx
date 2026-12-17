import React from 'react';
import { ShieldCheck, Scale, FileText, CheckCircle2, Lock, Radio, AlertOctagon } from 'lucide-react';

export const RegulatoryAndSecurity: React.FC = () => {
  return (
    <section id="regulatory" className="py-24 border-t border-silk relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-silk">
          <div>
            <span className="font-accent tracking-[0.2em] text-[11px] uppercase text-[#8b0000] dark:text-red-400 font-bold block mb-2">
              Divisions E & F • Regulatory Readiness & Defensive Security
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl text-navy-text font-normal">
              Statutory Compliance & Hardened Orbital Resilience
            </h2>
          </div>
          <p className="font-body text-navy-muted max-w-md text-sm mt-4 md:mt-0 leading-relaxed">
            Strict compliance with Indian DoT / WPC / IN-SPACe / TRAI statutory requirements alongside
            international ITU spectrum coordination and NIST SP 800-53 Zero Trust standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Statutory & Spectrum Compliance Matrix */}
          <div className="glass-panel p-8 rounded-2xl border border-silk space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-silk">
              <Scale className="w-5 h-5 text-[#8b0000] dark:text-red-400" />
              <div>
                <h3 className="font-headline text-xl text-navy-text">Statutory Telecommunications Approvals</h3>
                <span className="font-mono text-xs text-navy-faint">India & Global Jurisdiction Compliance</span>
              </div>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">IN-SPACe Authorization Track</span>
                  <span className="text-emerald-600 font-bold">READY FOR FILING</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Compliance tracking for non-geostationary orbit (NGSO) satellite network establishment, ground station teleport
                  licensing, and telemetry tracking & command (TTC) interfaces under Indian Space Policy 2023.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Department of Telecom (DoT) GMPCS</span>
                  <span className="text-[#0284c7] font-bold">CARRIER ADAPTER</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Global Mobile Personal Communication by Satellite (GMPCS) gateway interconnects. Security monitoring interfaces
                  integrated strictly through authorized Indian carrier nodes.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">WPC Wireless Planning & Coordination</span>
                  <span className="text-[#8b0000] dark:text-red-400 font-bold">SPECTRUM FILINGS</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Ku/Ka-band frequency allocation verification, feeder-link interference coordination with terrestrial microwave
                  links, and adherence to ITU Radio Regulations Appendix 4 ephemeris filings.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Orbital Debris Mitigation (IADC)</span>
                  <span className="text-emerald-600 font-bold">5-YEAR DISPOSAL</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Automated end-of-life perigee-lowering burn sequences compliant with Inter-Agency Space Debris Coordination
                  Committee (IADC) 5-year atmospheric re-entry guidelines.
                </p>
              </div>
            </div>
          </div>

          {/* Defensive Spacecraft & Link Security Controls */}
          <div className="glass-panel p-8 rounded-2xl border border-silk space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-silk">
              <ShieldCheck className="w-5 h-5 text-[#0284c7]" />
              <div>
                <h3 className="font-headline text-xl text-navy-text">Defensive Space & Network Resilience</h3>
                <span className="font-mono text-xs text-navy-faint">Zero-Trust Spacecraft Command Protocols</span>
              </div>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Command Authentication & Anti-Spoofing</span>
                  <span className="text-emerald-600 font-bold">ED25519 & HARDWARE HSM</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Spacecraft flight computers reject any telecommand packet lacking multi-party cryptographic signatures.
                  No direct command access exposed through public frontend interfaces.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Quantum-Safe Payload Encryption</span>
                  <span className="text-[#0284c7] font-bold">CRYSTALS-KYBER</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  All inter-satellite laser payloads and user-plane packets encapsulated with post-quantum lattice-based
                  encryption (NIST FIPS 203) guaranteeing forward secrecy against harvest-now-decrypt-later vectors.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Anti-Jamming Direct Sequence Spread Spectrum</span>
                  <span className="text-navy-text font-bold">DSSS & FREQ-HOPPING</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Carrier wave modulation detects intentional uplink interference and autonomously reconfigures sub-carrier
                  notches across 250 MHz channel bandwidths.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/5 dark:bg-white/5 border border-silk space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-text">Air-Gapped Telemetry Audit Ledger</span>
                  <span className="text-emerald-600 font-bold">WORM IMMUTABLE</span>
                </div>
                <p className="font-body text-navy-muted text-[11px] leading-relaxed">
                  Cryptographically chained audit logs for every gateway session, plan recharge, terminal authorization,
                  and routing update stored across write-once-read-many (WORM) storage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
