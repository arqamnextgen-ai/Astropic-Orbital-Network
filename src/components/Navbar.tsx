import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Radio, Code2, ShieldCheck, ChevronRight } from 'lucide-react';

interface NavbarProps {
  isDarkTheme: boolean;
  setIsDarkTheme: (val: boolean) => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onOpenDashboard: () => void;
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDarkTheme,
  setIsDarkTheme,
  activeSection,
  setActiveSection,
  onOpenDashboard,
  onOpenSimulator,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'overview', label: 'Platform' },
    { id: 'connectivity', label: 'Connectivity' },
    { id: 'plans-recharge', label: 'Plans & Recharge' },
    { id: 'network-tech', label: 'Network Tech' },
    { id: 'research-lab', label: '6G–10G Research' },
    { id: 'space-infra', label: 'Ground & Orbit' },
    { id: 'regulatory', label: 'Regulatory' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-header transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LOGO AREA & BASELINE ALIGNMENT */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => handleNavClick('overview')}
          >
            {/* Astropic Orbital Monogram (Gradient rings + Crimson & Azure nodes) */}
            <div className="relative w-9 h-9 flex items-center justify-center rounded-full bg-slate-900 border border-[#8b0000] shadow-sm">
              <svg className="w-8 h-8" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="#0f172a" />
                <ellipse
                  cx="50"
                  cy="50"
                  rx="36"
                  ry="14"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3"
                  strokeDasharray="5 3"
                  transform="rotate(-28 50 50)"
                />
                <ellipse
                  cx="50"
                  cy="50"
                  rx="36"
                  ry="14"
                  fill="none"
                  stroke="#8b0000"
                  strokeWidth="2.8"
                  transform="rotate(38 50 50)"
                />
                <circle cx="50" cy="50" r="6" fill="#fbfbf9" />
                <circle cx="78" cy="36" r="3.5" fill="#0284c7" />
                <circle cx="24" cy="62" r="3" fill="#8b0000" />
              </svg>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col">
              <span className="font-accent tracking-[0.16em] text-[15px] font-bold text-navy-text uppercase leading-none">
                Astropic
              </span>
              <span className="font-mono text-[9.5px] tracking-[0.24em] text-navy-faint uppercase leading-tight font-medium">
                Orbital Network
              </span>
            </div>
          </div>

          {/* DESKTOP NAVIGATION LINKS (Horizontally aligned along uniform baseline) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-3 py-1.5 text-[13px] font-medium tracking-wide rounded-md transition-colors ${
                  activeSection === link.id
                    ? 'text-[#8b0000] dark:text-red-400 bg-[#8b0000]/5 dark:bg-red-950/20 font-semibold'
                    : 'text-navy-muted hover:text-navy-text hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* RIGHT ACTION BUTTONS (Standardized 36px Height, Uniform Radii) */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkTheme(!isDarkTheme)}
              title={isDarkTheme ? 'Switch to Warm Alabaster Canvas' : 'Switch to Celestial Midnight'}
              className="w-9 h-9 flex items-center justify-center rounded-md border border-silk text-navy-muted hover:text-navy-text hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {isDarkTheme ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Secondary Action: Developer / API Access (36px) */}
            <button
              onClick={onOpenSimulator}
              className="btn-developer-36"
              title="Launch Satellite Network Simulator"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Simulate Mesh</span>
            </button>

            {/* Primary Action: Get Access / Customer Portal (36px) */}
            <button
              onClick={onOpenDashboard}
              className="btn-primary-36"
            >
              <span>Customer Portal</span>
            </button>
          </div>

          {/* MOBILE HAMBURGER BUTTON (Viewports < 1024px) */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsDarkTheme(!isDarkTheme)}
              className="w-9 h-9 flex items-center justify-center rounded-md border border-silk text-navy-muted"
            >
              {isDarkTheme ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-md border border-silk text-navy-text hover:bg-black/5"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE SLIDE-DOWN DRAWER MENU (Viewports under 1024px & 480px) */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-silk bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium flex items-center justify-between ${
                  activeSection === link.id
                    ? 'bg-[#8b0000]/10 text-[#8b0000] dark:text-red-400 font-semibold'
                    : 'text-navy-muted hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-navy-faint" />
              </button>
            ))}

            <div className="pt-3 border-t border-silk flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSimulator();
                }}
                className="w-full btn-developer-36 justify-center"
              >
                <Code2 className="w-4 h-4" />
                <span>Open Network Simulator</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDashboard();
                }}
                className="w-full btn-primary-36 justify-center"
              >
                <span>Customer Portal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
