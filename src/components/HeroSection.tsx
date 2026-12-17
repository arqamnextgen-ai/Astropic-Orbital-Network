import React from 'react';
import { ArrowRight, Globe, Shield, Terminal, Radio, Cpu, Layers } from 'lucide-react';

interface HeroSectionProps {
  onExploreConnectivity: () => void;
  onOpenResearchLab: () => void;
  onOpenApiDocs: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreConnectivity,
  onOpenResearchLab,
  onOpenApiDocs,
}) => {
  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-12 pb-20 overflow-hidden">
      {/* 1. TOP EDITORIAL META BADGE */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-silk glass-panel shadow-sm mb-6 z-20 animate-fade-in">
        <span className="w-2 h-2 rounded-full bg-[#0284c7] animate-ping" />
        <span className="font-mono text-[11px] tracking-wider uppercase text-navy-muted font-medium">
          AON Master Constellation • 3GPP Rel-17/18 NTN & Optical Laser Mesh
        </span>
      </div>

      {/* 2. TAGLINES & HEADLINE WITH BODONI MODA TYPOGRAPHY */}
      <div className="max-w-4xl mx-auto z-20">
        <div className="font-accent tracking-[0.25em] text-[12px] uppercase text-[#8b0000] dark:text-red-400 font-bold mb-3">
          One Planet. One Connected Network.
        </div>

        <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-navy-text tracking-tight leading-[1.12] mb-6">
          Satellite Connectivity for a{' '}
          <span className="italic font-normal text-[#8b0000] dark:text-red-400">
            More Connected
          </span>{' '}
          World.
        </h1>

        <p className="font-body text-base sm:text-lg md:text-xl text-navy-muted max-w-2xl mx-auto leading-relaxed mb-10">
          Explore satellite-first connectivity, network management, IoT communications and future
          telecommunications research through a unified digital platform.
        </p>

        {/* 3. DUAL ACTION BUTTONS (Editorial Standardized 36px/40px) */}
        <div className="flex flex-wrap items-center justify-center gap-4 z-20">
          {/* Primary CTA */}
          <button
            onClick={onExploreConnectivity}
            className="btn-primary-36 !h-11 !px-7 !text-sm group"
          >
            <span>Explore Connectivity</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Secondary CTA */}
          <button
            onClick={onOpenResearchLab}
            className="btn-secondary-36 !h-11 !px-6 !text-sm flex items-center gap-2"
          >
            <Cpu className="w-4 h-4 text-[#0284c7]" />
            <span>Open Network Research Lab</span>
          </button>

          {/* API Documentation Developer Button */}
          <button
            onClick={onOpenApiDocs}
            className="btn-developer-36 !h-11 !px-5 !text-xs flex items-center gap-2"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Read Documentation</span>
          </button>
        </div>
      </div>

      {/* 4. REALITY CHECK & TRANSPARENCY NOTICE (MANDATORY IN SPEC) */}
      <div className="mt-14 max-w-2xl mx-auto z-20">
        <div className="p-3 rounded-lg border border-silk glass-panel text-left flex items-start gap-3">
          <Shield className="w-4 h-4 text-[#8b0000] dark:text-red-400 mt-0.5 shrink-0" />
          <p className="font-mono text-[11px] leading-relaxed text-navy-muted">
            <strong className="text-navy-text font-semibold uppercase tracking-wider block mb-0.5">
              Epistemological Verification Notice
            </strong>
            ASTROPIC ORBITAL NETWORK is a software architecture, subscription billing, and network
            simulation ecosystem. Telecommunications connectivity operates strictly via integrations
            with authorized space and terrestrial network partners. Live telemetry is distinguished from
            modeled research data.
          </p>
        </div>
      </div>

      {/* 5. LIVE TELEMETRY STATS STRIP */}
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-4xl mx-auto z-20">
        <div className="glass-panel p-3.5 rounded-lg border border-silk text-center">
          <span className="font-mono text-[10px] uppercase text-navy-faint block">Constellation Type</span>
          <span className="font-headline text-lg text-navy-text font-semibold">LEO & MEO Hybrid</span>
        </div>
        <div className="glass-panel p-3.5 rounded-lg border border-silk text-center">
          <span className="font-mono text-[10px] uppercase text-navy-faint block">ISL Laser Wavelength</span>
          <span className="font-mono text-base text-[#0284c7] font-semibold">1,550 nm (Optical)</span>
        </div>
        <div className="glass-panel p-3.5 rounded-lg border border-silk text-center">
          <span className="font-mono text-[10px] uppercase text-navy-faint block">Simulated One-Way Latency</span>
          <span className="font-mono text-base text-[#8b0000] dark:text-red-400 font-semibold">18.4 ms LEO</span>
        </div>
        <div className="glass-panel p-3.5 rounded-lg border border-silk text-center">
          <span className="font-mono text-[10px] uppercase text-navy-faint block">Standard Track</span>
          <span className="font-mono text-base text-navy-text font-semibold">3GPP Rel-17 NTN / 6G</span>
        </div>
      </div>
    </section>
  );
};
