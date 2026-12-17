import React from 'react';
import { Shield, ArrowUpRight, Globe, Radio } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-silk bg-[#f5f4f0] dark:bg-[#070b12] text-navy-muted pt-16 pb-12 transition-colors relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-silk">
          {/* Col 1 & 2: Brand & Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 border border-[#8b0000] flex items-center justify-center">
                <Radio className="w-4 h-4 text-[#38bdf8]" />
              </div>
              <div className="flex flex-col">
                <span className="font-accent tracking-[0.2em] text-sm font-bold text-navy-text uppercase">
                  Astropic
                </span>
                <span className="font-mono text-[9px] tracking-[0.24em] text-navy-faint uppercase font-medium">
                  Orbital Network
                </span>
              </div>
            </div>

            <p className="font-body text-xs text-navy-muted leading-relaxed max-w-sm">
              "One Planet. One Connected Network."
              <br />
              A comprehensive, satellite-first telecommunications technology ecosystem. Uniting satellite
              broadband, direct-to-device connectivity, IoT, and 6G–10G network research.
            </p>

            <div className="pt-2 font-mono text-[11px] text-navy-faint space-y-1">
              <div>Short Name: <span className="text-navy-text font-bold">AON</span></div>
              <div>Parent Organization: <span className="text-navy-text font-bold">ASTROPIC</span></div>
              <div>Operational Track: <span className="text-navy-text font-bold">Software Architecture & Simulation</span></div>
            </div>
          </div>

          {/* Col 3: Connectivity Divisions */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-navy-text font-bold uppercase tracking-wider block text-[11px]">
              Connectivity Services
            </span>
            <ul className="space-y-2 text-navy-muted">
              <li><a href="#connectivity" className="hover:text-navy-text transition-colors">LEO Broadband Internet</a></li>
              <li><a href="#connectivity" className="hover:text-navy-text transition-colors">Direct-to-Device (D2D)</a></li>
              <li><a href="#connectivity" className="hover:text-navy-text transition-colors">Satellite IoT & Telemetry</a></li>
              <li><a href="#connectivity" className="hover:text-navy-text transition-colors">Maritime & Aviation Links</a></li>
              <li><a href="#plans-recharge" className="hover:text-navy-text transition-colors">Prepaid Mobile Recharge</a></li>
            </ul>
          </div>

          {/* Col 4: Telecommunication Science */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-navy-text font-bold uppercase tracking-wider block text-[11px]">
              Research & Simulation
            </span>
            <ul className="space-y-2 text-navy-muted">
              <li><a href="#network-tech" className="hover:text-navy-text transition-colors">Keplerian Constellation Sim</a></li>
              <li><a href="#research-lab" className="hover:text-navy-text transition-colors">6G / ITU IMT-2030 Lab</a></li>
              <li><a href="#research-lab" className="hover:text-navy-text transition-colors">7G Autonomous Swarm Track</a></li>
              <li><a href="#research-lab" className="hover:text-navy-text transition-colors">8G–10G Deep Space Horizon</a></li>
              <li><a href="#space-infra" className="hover:text-navy-text transition-colors">High-Altitude Ground Stations</a></li>
            </ul>
          </div>

          {/* Col 5: Astropic Ecosystem Links */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-navy-text font-bold uppercase tracking-wider block text-[11px]">
              Astropic Ecosystem
            </span>
            <ul className="space-y-2 text-navy-muted">
              <li>
                <a href="#" className="hover:text-navy-text transition-colors flex items-center gap-1">
                  <span>Astropic Quantum Research</span>
                  <ArrowUpRight className="w-3 h-3 text-navy-faint" />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-navy-text transition-colors flex items-center gap-1">
                  <span>Astropic Cloud</span>
                  <ArrowUpRight className="w-3 h-3 text-navy-faint" />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-navy-text transition-colors flex items-center gap-1">
                  <span>Astropic AI Studio</span>
                  <ArrowUpRight className="w-3 h-3 text-navy-faint" />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-navy-text transition-colors flex items-center gap-1">
                  <span>Zerun Systems Architecture</span>
                  <ArrowUpRight className="w-3 h-3 text-navy-faint" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Epistemological & Reality Check Disclaimer */}
        <div className="py-8 border-b border-silk">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-black/5 dark:bg-white/5 border border-silk text-xs font-mono text-navy-muted">
            <Shield className="w-4 h-4 text-[#8b0000] dark:text-red-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-navy-text font-bold uppercase tracking-wider block mb-1">
                Legal & Operational Reality Check Notice
              </strong>
              ASTROPIC ORBITAL NETWORK is a comprehensive software, network simulation, and billing platform.
              Physical telecommunications services require compatible radio hardware, orbital frequency allocations,
              authorized ground gateways, and contractual arrangements with licensed satellite operators. ASTROPIC
              does not claim proprietary ownership of operational satellite constellations without verified physical
              launch verification. All post-6G discussions (7G through 10G) represent academic and computational research
              tracks under active scientific study.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-navy-faint gap-3">
          <div>
            © {new Date().getFullYear()} ASTROPIC. All Rights Reserved. ASTROPIC ORBITAL NETWORK™
          </div>
          <div className="flex items-center gap-4">
            <span className="text-navy-text font-semibold">ITU Radio Regs Compliance</span>
            <span>•</span>
            <span className="text-navy-text font-semibold">IN-SPACe Policy Ready</span>
            <span>•</span>
            <span className="text-navy-text font-semibold">3GPP Rel-17/18 NTN</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
