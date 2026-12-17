import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Radio, Sparkles, Activity, Layers, Maximize2 } from 'lucide-react';

interface OrbitalMotionBackdropProps {
  isDarkTheme?: boolean;
}

interface SatelliteNode {
  id: number;
  orbitRadiusX: number;
  orbitRadiusY: number;
  orbitAngle: number;
  orbitTilt: number;
  speed: number;
  pulsePhase: number;
  name: string;
  type: 'LEO' | 'MEO' | 'GATEWAY';
  x: number;
  y: number;
}

export const OrbitalMotionBackdrop: React.FC<OrbitalMotionBackdropProps> = ({ isDarkTheme = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Motion and Effect toggles (user controllable AfterEffects suite)
  const [showHUD, setShowHUD] = useState<boolean>(true);
  const [showLaserMesh, setShowLaserMesh] = useState<boolean>(true);
  const [show4DTensors, setShow4DTensors] = useState<boolean>(true);
  const [motionSpeed, setMotionSpeed] = useState<number>(1.0);
  const [isMotionPaused, setIsMotionPaused] = useState<boolean>(false);
  const [telemetryStats, setTelemetryStats] = useState({
    activeBeams: 18,
    dopplerShift: '+1.42 kHz',
    islThroughput: '142.8 Gbps',
    orbitalElevation: '42.6°',
  });

  // Mouse Parallax coordinates (5D phase offset)
  const mousePos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mousePos.current.targetX = (e.clientX / innerWidth - 0.5) * 40;
      mousePos.current.targetY = (e.clientY / innerHeight - 0.5) * 40;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // Responsive Canvas Resizing
    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      canvas.width = containerRef.current.clientWidth * window.devicePixelRatio;
      canvas.height = containerRef.current.clientHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Initialize 28 Constellation Nodes
    const satellites: SatelliteNode[] = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const plane = i % 4;
      satellites.push({
        id: i + 1,
        orbitRadiusX: 240 + (i % 6) * 60,
        orbitRadiusY: 90 + (i % 6) * 35,
        orbitAngle: (i * (Math.PI * 2)) / count,
        orbitTilt: -0.35 + plane * 0.22,
        speed: 0.003 + (i % 3) * 0.0015,
        pulsePhase: Math.random() * Math.PI * 2,
        name: `AON-${100 + i}`,
        type: i % 7 === 0 ? 'MEO' : 'LEO',
        x: 0,
        y: 0,
      });
    }

    // Ground Gateways (Earth anchor points)
    const groundGateways = [
      { name: 'Svalbard Arctic Gateway', rx: 0.28, ry: 0.52 },
      { name: 'Ladakh High-Altitude Ground Station', rx: 0.58, ry: 0.58 },
      { name: 'Atacama Laser Facility', rx: 0.38, ry: 0.68 },
      { name: 'Hawaii Pacific Relay', rx: 0.74, ry: 0.62 },
    ];

    const render = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      // Smooth mouse parallax lerp
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5 + mousePos.current.x * 0.4;
      const centerY = height * 0.45 + mousePos.current.y * 0.4;

      if (!isMotionPaused) {
        time += 0.015 * motionSpeed;
      }

      // 1. RENDER 4D/5D TENSOR WAVEFRONTS (SPACETIME FIELD OSCILLATION)
      if (show4DTensors) {
        ctx.save();
        for (let ring = 1; ring <= 4; ring++) {
          const rBase = 160 + ring * 110;
          const rDilation = Math.sin(time * 0.8 + ring) * 12;
          const radius = rBase + rDilation;

          ctx.beginPath();
          ctx.ellipse(centerX, centerY, radius, radius * 0.42, -0.22, 0, Math.PI * 2);
          ctx.strokeStyle =
            ring % 2 === 0
              ? `rgba(139, 0, 0, ${0.12 - ring * 0.02})` // Harvard Crimson
              : `rgba(2, 132, 199, ${0.14 - ring * 0.025})`; // Quantum Azure
          ctx.lineWidth = 1.2;
          ctx.setLineDash([6, 12 + ring * 4]);
          ctx.lineDashOffset = -time * 25 * (ring % 2 === 0 ? 1 : -1);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. UPDATE SATELLITE POSITIONS & DRAW ORBITS
      satellites.forEach((sat) => {
        if (!isMotionPaused) {
          sat.orbitAngle += sat.speed * motionSpeed;
        }

        // Elliptic orbit projection with tilt
        const cosAngle = Math.cos(sat.orbitAngle);
        const sinAngle = Math.sin(sat.orbitAngle);

        // Rotation by tilt
        const rotX = cosAngle * sat.orbitRadiusX;
        const rotY = sinAngle * sat.orbitRadiusY;

        sat.x = centerX + rotX * Math.cos(sat.orbitTilt) - rotY * Math.sin(sat.orbitTilt);
        sat.y = centerY + rotX * Math.sin(sat.orbitTilt) + rotY * Math.cos(sat.orbitTilt);
      });

      // 3. DRAW INTER-SATELLITE LASER (ISL) OPTICAL MESH
      if (showLaserMesh) {
        ctx.save();
        for (let i = 0; i < satellites.length; i++) {
          for (let j = i + 1; j < satellites.length; j++) {
            const s1 = satellites[i];
            const s2 = satellites[j];
            const dx = s2.x - s1.x;
            const dy = s2.y - s1.y;
            const dist = Math.sqrt(dx * dy + dy * dy);

            // Connect nearby satellites within optical laser line-of-sight range
            if (dist < 260) {
              const alpha = (1 - dist / 260) * 0.45;
              const isCrimson = (i + j) % 3 === 0;

              // Laser beam gradient
              const grad = ctx.createLinearGradient(s1.x, s1.y, s2.x, s2.y);
              if (isCrimson) {
                grad.addColorStop(0, `rgba(139, 0, 0, ${alpha * 0.9})`);
                grad.addColorStop(0.5, `rgba(2, 132, 199, ${alpha * 1.2})`);
                grad.addColorStop(1, `rgba(139, 0, 0, ${alpha * 0.9})`);
              } else {
                grad.addColorStop(0, `rgba(2, 132, 199, ${alpha * 0.9})`);
                grad.addColorStop(0.5, `rgba(255, 255, 255, ${alpha * 1.5})`);
                grad.addColorStop(1, `rgba(2, 132, 199, ${alpha * 0.9})`);
              }

              ctx.beginPath();
              ctx.moveTo(s1.x, s1.y);
              ctx.lineTo(s2.x, s2.y);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1;
              ctx.stroke();

              // Laser data photon packet traveling along the beam
              const packetPos = (time * 1.2 + (i * 0.3)) % 1;
              const px = s1.x + dx * packetPos;
              const py = s1.y + dy * packetPos;

              ctx.beginPath();
              ctx.arc(px, py, 1.8, 0, Math.PI * 2);
              ctx.fillStyle = isCrimson ? '#ef4444' : '#38bdf8';
              ctx.shadowColor = isCrimson ? '#8b0000' : '#0284c7';
              ctx.shadowBlur = 6;
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          }
        }
        ctx.restore();
      }

      // 4. DRAW GROUND-TO-SPACE UPLINK/DOWNLINK BEAMS
      groundGateways.forEach((gw, idx) => {
        const gx = width * gw.rx + mousePos.current.x * 0.2;
        const gy = height * gw.ry + mousePos.current.y * 0.2;

        // Ground anchor pulse
        ctx.beginPath();
        ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#0284c7';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(gx, gy, 9 + Math.sin(time * 3 + idx) * 3, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Connect to nearest satellite
        let nearestSat = satellites[0];
        let minDist = 999999;
        satellites.forEach((s) => {
          const d = Math.hypot(s.x - gx, s.y - gy);
          if (d < minDist) {
            minDist = d;
            nearestSat = s;
          }
        });

        if (nearestSat && minDist < 380) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(nearestSat.x, nearestSat.y);
          ctx.strokeStyle = 'rgba(2, 132, 199, 0.32)';
          ctx.setLineDash([4, 6]);
          ctx.lineDashOffset = -time * 30;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Uplink packet
          const uplinkT = (time * 1.5 + idx * 0.25) % 1;
          const upX = gx + (nearestSat.x - gx) * uplinkT;
          const upY = gy + (nearestSat.y - gy) * uplinkT;
          ctx.beginPath();
          ctx.arc(upX, upY, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
          ctx.restore();
        }
      });

      // 5. DRAW SATELLITE NODES & PHOTON HALOS
      satellites.forEach((sat) => {
        const pulse = 1 + 0.3 * Math.sin(time * 3 + sat.pulsePhase);
        const isAzure = sat.type === 'LEO';

        // Outer glow
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 7 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = isAzure ? 'rgba(2, 132, 199, 0.15)' : 'rgba(139, 0, 0, 0.2)';
        ctx.fill();

        // Core satellite node
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = isAzure ? '#0284c7' : '#8b0000';
        ctx.fill();

        // Tiny solar array wings
        ctx.strokeStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.7)' : 'rgba(15, 23, 42, 0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sat.x - 6, sat.y);
        ctx.lineTo(sat.x + 6, sat.y);
        ctx.stroke();
      });

      // 6. AFTEREFFECTS HUD TELEMETRY OVERLAYS
      if (showHUD) {
        ctx.save();
        // Central Orbital Horizon Reticle
        ctx.strokeStyle = isDarkTheme ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)';
        ctx.lineWidth = 1;

        // Coordinate crosshair
        ctx.beginPath();
        ctx.moveTo(centerX - 80, centerY);
        ctx.lineTo(centerX + 80, centerY);
        ctx.moveTo(centerX, centerY - 60);
        ctx.lineTo(centerX, centerY + 60);
        ctx.stroke();

        // Corner Framing Markers
        const pad = 24;
        const cornerLen = 16;
        ctx.strokeStyle = isDarkTheme ? 'rgba(56, 189, 248, 0.3)' : 'rgba(2, 132, 199, 0.35)';

        // Top-left
        ctx.beginPath();
        ctx.moveTo(pad, pad + cornerLen);
        ctx.lineTo(pad, pad);
        ctx.lineTo(pad + cornerLen, pad);
        // Top-right
        ctx.moveTo(width - pad - cornerLen, pad);
        ctx.lineTo(width - pad, pad);
        ctx.lineTo(width - pad, pad + cornerLen);
        // Bottom-left
        ctx.moveTo(pad, height - pad - cornerLen);
        ctx.lineTo(pad, height - pad);
        ctx.lineTo(pad + cornerLen, height - pad);
        // Bottom-right
        ctx.moveTo(width - pad - cornerLen, height - pad);
        ctx.lineTo(width - pad, height - pad);
        ctx.lineTo(width - pad, height - pad - cornerLen);
        ctx.stroke();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Telemetry ticker updater
    const interval = setInterval(() => {
      setTelemetryStats({
        activeBeams: Math.floor(16 + Math.random() * 8),
        dopplerShift: `${(1.3 + Math.random() * 0.3).toFixed(2)} kHz`,
        islThroughput: `${(140 + Math.random() * 12).toFixed(1)} Gbps`,
        orbitalElevation: `${(41 + Math.random() * 4).toFixed(1)}°`,
      });
    }, 2500);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      clearInterval(interval);
    };
  }, [showHUD, showLaserMesh, show4DTensors, motionSpeed, isMotionPaused, isDarkTheme]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
    >
      {/* 1. CINEMATIC PHOTOREALISTIC CONSTELLATION BACKDROP WITH KEN BURNS 3D PARALLAX */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `url('/assets/hero-constellation.jpg')`,
          transform: `scale(1.06) translate(${mousePos.current.targetX * 0.15}px, ${
            mousePos.current.targetY * 0.15
          }px)`,
          filter: isDarkTheme
            ? 'brightness(0.72) contrast(1.12)'
            : 'brightness(0.92) contrast(1.05) saturate(0.95)',
          opacity: isDarkTheme ? 0.88 : 0.42,
        }}
      />

      {/* 2. RADIAL BURGUNDY-TO-AZURE COLOR DIFFUSION HERO AURA */}
      <div className="hero-radial-diffusion" />

      {/* 3. ALABASTER / CELESTIAL SOFT GRADIENT TRANSITION VEILS */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDarkTheme
            ? 'linear-gradient(to bottom, rgba(9, 13, 22, 0.45) 0%, rgba(9, 13, 22, 0.75) 60%, rgba(9, 13, 22, 0.98) 100%)'
            : 'linear-gradient(to bottom, rgba(251, 251, 249, 0.4) 0%, rgba(251, 251, 249, 0.7) 50%, rgba(251, 251, 249, 0.98) 100%)',
        }}
      />

      {/* 4. REAL-TIME 4D/5D MOTION CANVAS ENGINE */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10" />

      {/* 5. AFTEREFFECTS TELEMETRY & GRAPHICS CONTROL SUITE (INTERACTIVE FLOATING PANEL) */}
      <div className="absolute top-24 right-6 hidden xl:flex flex-col gap-2 z-20 pointer-events-auto">
        <div className="glass-panel rounded-lg p-3 text-xs shadow-md border-silk transition-all hover:shadow-lg max-w-[260px]">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-silk">
            <span className="font-mono text-[10px] tracking-wider uppercase text-navy-muted flex items-center gap-1.5 font-semibold">
              <Activity className="w-3.5 h-3.5 text-[#0284c7] animate-pulse" />
              4D/5D Motion Suite
            </span>
            <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#0284c7]/10 text-[#0284c7] font-medium">
              60 FPS
            </span>
          </div>

          {/* Quick HUD Metrics */}
          <div className="grid grid-cols-2 gap-2 mb-3 font-mono text-[10px]">
            <div className="bg-white/40 dark:bg-slate-900/40 p-1.5 rounded border border-silk">
              <span className="text-navy-faint block text-[9px]">ISL MESH RATE</span>
              <span className="font-semibold text-[#0284c7]">{telemetryStats.islThroughput}</span>
            </div>
            <div className="bg-white/40 dark:bg-slate-900/40 p-1.5 rounded border border-silk">
              <span className="text-navy-faint block text-[9px]">DOPPLER COMP</span>
              <span className="font-semibold text-[#8b0000] dark:text-red-400">
                {telemetryStats.dopplerShift}
              </span>
            </div>
          </div>

          {/* Effect Toggles */}
          <div className="flex flex-col gap-1.5 pt-1">
            <button
              onClick={() => setShowLaserMesh(!showLaserMesh)}
              className={`flex items-center justify-between px-2 py-1 rounded text-[11px] transition-colors ${
                showLaserMesh
                  ? 'bg-[#0284c7]/10 text-[#0284c7] font-medium'
                  : 'text-navy-muted hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Radio className="w-3 h-3" /> Photonic Laser Links
              </span>
              <span>{showLaserMesh ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setShow4DTensors(!show4DTensors)}
              className={`flex items-center justify-between px-2 py-1 rounded text-[11px] transition-colors ${
                show4DTensors
                  ? 'bg-[#8b0000]/10 text-[#8b0000] dark:text-red-400 font-medium'
                  : 'text-navy-muted hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Layers className="w-3 h-3" /> 4D Tensor Geodesics
              </span>
              <span>{show4DTensors ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setShowHUD(!showHUD)}
              className={`flex items-center justify-between px-2 py-1 rounded text-[11px] transition-colors ${
                showHUD
                  ? 'bg-slate-200/50 dark:bg-slate-800 text-navy-text font-medium'
                  : 'text-navy-muted hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {showHUD ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />} AfterEffects HUD
              </span>
              <span>{showHUD ? 'VISIBLE' : 'HIDDEN'}</span>
            </button>

            {/* Motion Speed Slider */}
            <div className="flex items-center justify-between pt-1 text-[10px] text-navy-faint font-mono">
              <span>WARP SPEED</span>
              <div className="flex gap-1">
                {[0.5, 1.0, 2.0].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => {
                      setMotionSpeed(spd);
                      setIsMotionPaused(false);
                    }}
                    className={`px-1.5 py-0.5 rounded text-[9px] ${
                      motionSpeed === spd && !isMotionPaused
                        ? 'bg-[#0f172a] text-white dark:bg-white dark:text-slate-900 font-bold'
                        : 'bg-slate-100 dark:bg-slate-800 text-navy-muted'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
