import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { OrbitalMotionBackdrop } from './components/OrbitalMotionBackdrop';
import { HeroSection } from './components/HeroSection';
import { ConnectivityServices } from './components/ConnectivityServices';
import { RechargeAndPlans } from './components/RechargeAndPlans';
import { NetworkTechnologySimulator } from './components/NetworkTechnologySimulator';
import { FutureResearch6G10G } from './components/FutureResearch6G10G';
import { SpaceInfrastructure } from './components/SpaceInfrastructure';
import { RegulatoryAndSecurity } from './components/RegulatoryAndSecurity';
import { Footer } from './components/Footer';
import { CustomerDashboardModal } from './components/CustomerDashboardModal';
import { ApiDocsModal } from './components/ApiDocsModal';

export function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isApiDocsOpen, setIsApiDocsOpen] = useState(false);

  // Apply Dark Theme Class to Root Document
  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
  }, [isDarkTheme]);

  const handleExploreConnectivity = () => {
    const el = document.getElementById('connectivity');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenResearchLab = () => {
    const el = document.getElementById('research-lab');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenSimulator = () => {
    const el = document.getElementById('network-tech');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col transition-colors duration-300">
      {/* 1. STICKY BLUR GLASSMORPHISM HEADER */}
      <Navbar
        isDarkTheme={isDarkTheme}
        setIsDarkTheme={setIsDarkTheme}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenDashboard={() => setIsDashboardOpen(true)}
        onOpenSimulator={handleOpenSimulator}
      />

      {/* 2. HERO COMPOSITION WITH 4D/5D MOTION & VIDEO GRAPHICS BACKDROP */}
      <div id="overview" className="relative w-full">
        <OrbitalMotionBackdrop isDarkTheme={isDarkTheme} />
        <HeroSection
          onExploreConnectivity={handleExploreConnectivity}
          onOpenResearchLab={handleOpenResearchLab}
          onOpenApiDocs={() => setIsApiDocsOpen(true)}
        />
      </div>

      {/* 3. DIVISION A: CUSTOMER CONNECTIVITY SERVICES */}
      <ConnectivityServices
        onSelectPlan={(planId) => {
          const el = document.getElementById('plans-recharge');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4. DIVISION B: TELECOM RECHARGE & SUBSCRIPTION MANAGEMENT */}
      <RechargeAndPlans />

      {/* 5. DIVISION C: SATELLITE NETWORK SIMULATOR & TELEMETRY */}
      <NetworkTechnologySimulator />

      {/* 6. DIVISION D: 6G–10G FUTURE TELECOM RESEARCH TRACK */}
      <FutureResearch6G10G />

      {/* 7. DIVISION E: GROUND GATEWAYS & SPACE SEGMENT */}
      <SpaceInfrastructure />

      {/* 8. DIVISION F: REGULATORY READINESS & DEFENSIVE SECURITY */}
      <RegulatoryAndSecurity />

      {/* 9. LUXURY EDITORIAL FOOTER */}
      <Footer />

      {/* MODALS */}
      <CustomerDashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />

      <ApiDocsModal
        isOpen={isApiDocsOpen}
        onClose={() => setIsApiDocsOpen(false)}
      />
    </div>
  );
}

export default App;
