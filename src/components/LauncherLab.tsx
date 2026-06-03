/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { UserStats } from '../types';

interface LauncherLabProps {
  stats: UserStats;
  onUpdateStats: (updater: (prev: UserStats) => UserStats) => void;
  onBack: () => void;
}

interface GravityZone {
  name: string;
  g: number; // m/s^2
  color: string;
  skyColor: string;
  accent: string;
  fact: string;
}

const GRAVITY_ZONES: Record<string, GravityZone> = {
  earth: {
    name: '🌎 Earth (Normal)',
    g: 9.8,
    color: 'text-emerald-600',
    skyColor: 'from-[#1e90ff] to-[#041d3d]',
    accent: '#264653',
    fact: "Standard Earth gravity of 9.8 m/s² keeps your feet snug on the ground. Water behaves nicely and friction is balanced!"
  },
  moon: {
    name: '🌙 The Moon (Super Float)',
    g: 1.6,
    color: 'text-zinc-500',
    skyColor: 'from-[#4a4e69] to-[#010203]',
    accent: '#9a8c98',
    fact: "The Moon has 1/6th of Earth's gravity! With practically no resistance or pull, your beaker-rocket floats like a bubble!"
  },
  jupiter: {
    name: '🪐 Jupiter (Huge Gravity!)',
    g: 24.8,
    color: 'text-orange-600',
    skyColor: 'from-[#d97706] to-[#2d1101]',
    accent: '#bc6c25',
    fact: "Jupiter's enormous mass creates heavy gravity of 24.8 m/s²! It crushes rocket flights quickly, forcing heavy thrust to rise."
  }
};

export default function LauncherLab({ stats, onUpdateStats, onBack }: LauncherLabProps) {
  const [angle, setAngle] = useState<number>(45); // Degrees (15 - 90)
  const [thrust, setThrust] = useState<number>(3); // 1 to 5 (Low to Max)
  const [gravityKey, setGravityKey] = useState<string>('earth');
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [maxHeightReached, setMaxHeightReached] = useState<number>(0);
  const [flightStatus, setFlightStatus] = useState<string>("Ready on launchpad! Adjust settings and fire!");

  // Canvas and Animation Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Trajectory physical state
  const physicsRef = useRef<{
    t: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    g: number;
    trail: { x: number; y: number }[];
    stars: { x: number; y: number; collected: boolean }[];
  }>({
    t: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    g: 9.8,
    trail: [],
    stars: []
  });

  const selectedGravity = GRAVITY_ZONES[gravityKey];

  // Regulate Canvas sizing and initial static drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fixed canvas coordinates sizing matching container ratio
    canvas.width = 640;
    canvas.height = 360;

    // Setup stars to gather in air
    const setupStars = () => {
      const generatedStars = [
        { x: 150, y: 150, collected: false },
        { x: 300, y: 70, collected: false },
        { x: 450, y: 140, collected: false },
        { x: 500, y: 220, collected: false }
      ];
      physicsRef.current.stars = generatedStars;
    };

    if (!isFlying) {
      setupStars();
      drawStaticPad(ctx, canvas.width, canvas.height);
    }
  }, [isFlying, angle, gravityKey]);

  // Static pre-launch visual
  const drawStaticPad = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);

    // Sky Background gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#001c3a');
    sky.addColorStop(1, '#005faf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Gridlines for lab look
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Floating Ground Launchpad bottom
    ctx.fillStyle = '#333123';
    ctx.fillRect(0, h - 30, w, 30);
    ctx.fillStyle = '#201c00';
    ctx.fillRect(0, h - 30, w, 6);

    // Draw launch bracket tube pointing in the active launch angle
    const angleRad = (angle * Math.PI) / 180;
    const startX = 60;
    const startY = h - 30;
    const len = 45;
    const endX = startX + len * Math.cos(angleRad);
    const endY = startY - len * Math.sin(angleRad);

    ctx.strokeStyle = '#ffe600';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // Rocket capsule residing nestled in the bracket
    ctx.fillStyle = '#b9082c';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(endX, endY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Star helpers on background
    physicsRef.current.stars.forEach(s => {
      drawStar(ctx, s.x, s.y, 8, 4, '#fbc4ab');
    });
  };

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: any) => {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = '#ffe600';
    ctx.fill();
    ctx.strokeStyle = '#333123';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  // Trajectory Simulation Animation Loop
  const launchRocketAnimation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    // Speed calculation base
    const initialVelocity = thrust * 19; // m/s
    const angleRad = (angle * Math.PI) / 180;

    physicsRef.current = {
      t: 0,
      x: 60,
      y: h - 30,
      vx: initialVelocity * Math.cos(angleRad),
      vy: initialVelocity * Math.sin(angleRad),
      g: selectedGravity.g * 0.45, // Scaled for gorgeous cartoon flight frames
      trail: [],
      stars: physicsRef.current.stars.map(s => ({ ...s, collected: false }))
    };

    let peakAlt = 0;
    let starStreakCount = 0;

    const updateFrame = () => {
      const state = physicsRef.current;
      
      // Step increment
      state.t += 0.12;
      
      // Euler integration of project kinetics
      state.x += state.vx * 0.12;
      state.vy -= state.g * 0.12;
      state.y -= state.vy * 0.12;

      // Track trajectory trails
      state.trail.push({ x: state.x, y: state.y });
      if (state.trail.length > 55) state.trail.shift();

      // Cap maximum heights in real-world metric labels
      const currentRealAlt = Math.max(0, Math.floor((h - 30 - state.y) * 1.8));
      if (currentRealAlt > peakAlt) {
        peakAlt = currentRealAlt;
        setMaxHeightReached(peakAlt);
      }

      // Check star collections
      state.stars.forEach(s => {
        if (!s.collected) {
          const dx = state.x - s.x;
          const dy = state.y - s.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 22) {
            s.collected = true;
            starStreakCount++;
            setFlightStatus(`⭐ Star caught in mid-air! Bonus fuel unlocked!`);
            onUpdateStats(prev => ({
              ...prev,
              score: prev.score + 25,
              stars: prev.stars + 1
            }));
          }
        }
      });

      // Clearance of canvas
      ctx.clearRect(0, 0, w, h);

      // Celestial Background Sky colors
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (gravityKey === 'earth') {
        skyGrad.addColorStop(0, '#011222');
        skyGrad.addColorStop(1, '#005faf');
      } else if (gravityKey === 'moon') {
        skyGrad.addColorStop(0, '#1c1c1e');
        skyGrad.addColorStop(1, '#4a4e69');
      } else {
        skyGrad.addColorStop(0, '#2d1101');
        skyGrad.addColorStop(1, '#ca8a04');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let xNum = 0; xNum < w; xNum += 40) {
        ctx.beginPath();
        ctx.moveTo(xNum, 0);
        ctx.lineTo(xNum, h);
        ctx.stroke();
      }
      for (let yNum = 0; yNum < h; yNum += 40) {
        ctx.beginPath();
        ctx.moveTo(0, yNum);
        ctx.lineTo(w, yNum);
        ctx.stroke();
      }

      // Uncollected stars
      state.stars.forEach(s => {
        if (!s.collected) {
          drawStar(ctx, s.x, s.y, 8, 5, 2);
        }
      });

      // Ground landing baseline
      ctx.fillStyle = '#333123';
      ctx.fillRect(0, h - 30, w, 30);
      ctx.fillStyle = '#201c00';
      ctx.fillRect(0, h - 30, w, 6);

      // Draw exhaust bubble smoke trial mapping
      ctx.fillStyle = 'rgba(255, 230, 0, 0.45)';
      state.trail.forEach((pos, index) => {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 4 + index * 0.16, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Beaker-Rocket Capsule
      ctx.save();
      ctx.translate(state.x, state.y);
      // Direction rotation mapping based on velocity vector!
      const currentAngle = Math.atan2(-state.vy, state.vx);
      ctx.rotate(currentAngle);

      // Rocket cartoon structure body:
      // Red chemical capsule core with glowing green liquid inside!
      ctx.fillStyle = '#b9082c';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      
      // Rocket shell capsule
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-10, -10);
      ctx.lineTo(-15, -4);
      ctx.lineTo(-15, 4);
      ctx.lineTo(-10, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Exhaust burst particles when flying
      if (state.vy > -5) {
        ctx.fillStyle = '#ffe600';
        ctx.beginPath();
        ctx.moveTo(-16, -4);
        ctx.lineTo(-30, 0);
        ctx.lineTo(-16, 4);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      // Check boundary limit collision
      const outOfBounds = state.x > w + 20 || state.x < -20;
      const hitGround = state.y >= h - 30;

      if (hitGround && state.t > 1) {
        // Safe Landing or explosion
        setIsFlying(false);
        setFlightStatus(
          `Touchdown! Absolute peak height scored was ${peakAlt} meters in ${selectedGravity.name}! ${starStreakCount} stars gathered!`
        );

        // Update overall stats if height record is broken!
        onUpdateStats(prev => ({
          ...prev,
          highestRocketAltitude: Math.max(prev.highestRocketAltitude, peakAlt)
        }));
      } else if (outOfBounds) {
        setIsFlying(false);
        setFlightStatus(
          `Rocket speed propelled us into orbit! Flight scored a grand height of ${peakAlt} meters!`
        );
        onUpdateStats(prev => ({
          ...prev,
          highestRocketAltitude: Math.max(prev.highestRocketAltitude, peakAlt),
          score: prev.score + 50
        }));
      } else {
        // Keep looping frame updates
        animationFrameRef.current = requestAnimationFrame(updateFrame);
      }
    };

    updateFrame();
  };

  const handleLaunch = () => {
    if (isFlying) return;
    setIsFlying(true);
    setFlightStatus("T-minus zero: IG-NITION! 🚀 Squirting rocket molecules!");
    launchRocketAnimation();
  };

  // Clean-up loop frames
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-brand-blue bg-pattern text-brand-dark p-4 md:p-6 flex flex-col font-sans">
      
      {/* Top Bar Navigation */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 mb-4 z-10">
        <button 
          id="btn-physics-back"
          onClick={onBack}
          className="bg-brand-red text-white font-display text-base font-black px-5 py-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#410008] active:translate-y-1 active:shadow-[0_1px_0_0_#410008] transition-all flex items-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined fill text-xl">arrow_back</span>
          DASHBOARD
        </button>

        <div className="bg-white px-5 py-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123] flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-brand-yellow text-2xl drop-shadow-[0_2px_0_#000]">stars</span>
            <span className="font-display text-lg font-black">{stats.stars} STARS</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined fill text-pink-600 text-2xl">rocket_launch</span>
            <span className="font-display text-lg font-black">
              MAX: {stats.highestRocketAltitude}M
            </span>
          </div>
        </div>
      </header>

      {/* Main Workstation Layout */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1 z-10">
        
        {/* Play Live simulation block */}
        <section className="lg:col-span-8 bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 md:p-6 flex flex-col justify-between min-h-[460px]">
          
          {/* Advice Bubble */}
          <div className="relative bg-brand-surface p-4 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123] mb-4 flex gap-3 items-center">
            <div className="w-14 h-14 bg-white rounded-full border-2 border-brand-dark flex-shrink-0 overflow-hidden flex items-center justify-center">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ"
                alt="Dr Beaker"
                className="w-12 h-12 object-cover"
              />
            </div>
            <p className="text-sm md:text-base font-bold text-brand-dark leading-snug">
              {flightStatus}
            </p>
          </div>

          {/* Graphics View Canvas container */}
          <div className="flex-1 rounded-2xl border-4 border-brand-dark-alt overflow-hidden bg-brand-dark relative shadow-inner">
            <canvas 
              ref={canvasRef} 
              className="w-full h-full block" 
            />

            {/* Float numeric labels overlays over flight canvas */}
            <div className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-lg border-2 border-brand-dark-alt text-xs font-mono font-black flex flex-col shadow-md">
              <span className="text-brand-purple">ALTITUDE: {maxHeightReached}M</span>
              <span className="text-brand-coral">G-PULL: {selectedGravity.g} m/s²</span>
            </div>
          </div>

          {/* Core launch controller */}
          <div className="w-full mt-4">
            <button
              id="btn-rocket-fire"
              onClick={handleLaunch}
              disabled={isFlying}
              className={`w-full font-display text-lg font-black py-4 rounded-2xl border-4 border-brand-dark-alt transition-all flex items-center justify-center gap-2 cursor-pointer 
                ${isFlying 
                  ? 'bg-zinc-300 text-zinc-500 border-zinc-400 cursor-not-allowed shadow-[0_4px_0_0_#bbb]' 
                  : 'bg-brand-red text-white shadow-[0_5px_0_0_#410008] hover:-translate-y-0.5 hover:shadow-[0_7px_0_0_#410008] active:translate-y-1 active:shadow-[0_1px_0_0_#410008]'
                }
              `}
            >
              <span className="material-symbols-outlined fill text-2xl animate-pulse">rocket_launch</span>
              {isFlying ? 'SIMULATING ORBIT KINETICS...' : 'IGNIGHT PROPELLANT! 🚀'}
            </button>
          </div>
        </section>

        {/* Adjustments control drawer panels */}
        <section className="lg:col-span-4 bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 flex flex-col justify-between">
          
          <div className="space-y-4">
            <h2 className="font-display text-lg font-black text-brand-dark mb-2 flex items-center gap-2 border-b-2 pb-2 border-brand-dark-alt/10">
              <span className="material-symbols-outlined fill text-brand-blue">handyman</span>
              FLIGHT TUNERS
            </h2>

            {/* 1. Launch Trajectory angle */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-display text-xs font-black uppercase text-brand-dark-alt">Launch Angle:</label>
                <span className="font-mono text-xs font-black text-brand-purple">{angle}°</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="90" 
                value={angle} 
                onChange={(e) => setAngle(Number(e.target.value))}
                disabled={isFlying}
                className="w-full h-3 bg-brand-surface-high border-2 border-brand-dark-alt rounded-lg appearance-none cursor-pointer accent-brand-purple disabled:opacity-50"
              />
              <p className="text-[10px] text-gray-500 font-bold mt-1">45 degrees gives the longest distance, whilst 90 blasts straight up!</p>
            </div>

            {/* 2. Fuel Thrust */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="font-display text-xs font-black uppercase text-brand-dark-alt">Fuel Propellant Thrust:</label>
                <span className="font-mono text-xs font-black text-brand-red">{thrust}/5 LITER</span>
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => setThrust(val)}
                    disabled={isFlying}
                    className={`flex-1 py-1.5 rounded-lg border-2 font-display text-xs font-black active:translate-y-0.5 cursor-pointer disabled:opacity-50
                      ${thrust === val 
                        ? 'bg-brand-red text-white border-brand-dark-alt shadow-[0_2.5px_0_0_#410008]' 
                        : 'bg-brand-surface border-brand-dark-alt shadow-[0_2.5px_0_0_#ccc]'
                      }
                    `}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-500 font-bold mt-1">More thrust means extreme initial velocity to break out of high gravity forces!</p>
            </div>

            {/* 3. Celestial Gravity dropdown */}
            <div>
              <label className="font-display text-xs font-black uppercase text-brand-dark-alt block mb-1">Celestial gravity zone:</label>
              <div className="space-y-1.5">
                {Object.entries(GRAVITY_ZONES).map(([key, zone]) => (
                  <button
                    key={key}
                    onClick={() => setGravityKey(key)}
                    disabled={isFlying}
                    className={`w-full p-2 rounded-xl border-2 font-display text-xs font-black active:translate-y-0.5 flex justify-between items-center cursor-pointer disabled:opacity-50
                      ${gravityKey === key 
                        ? 'border-brand-purple bg-purple-50 shadow-[0_2.5px_0_0_#5352ed]' 
                        : 'border-brand-dark-alt/30 hover:border-brand-dark-alt shadow-[0_2.5px_0_0_#bbb]'
                      }
                    `}
                  >
                    <span>{zone.name}</span>
                    <span className="text-[10px] font-bold text-gray-500">{zone.g} m/s²</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-5 bg-brand-yellow/15 p-3 border-2 border-brand-dark-alt rounded-2xl text-[11px] font-bold leading-normal text-brand-dark-alt">
            <span className="bg-brand-red/25 text-brand-red px-1.5 py-0.2 rounded font-black mr-1 inline-block">📚 GRAV FACT</span>
            {selectedGravity.fact}
          </div>

        </section>

      </div>

      {/* Physics guide details */}
      <footer className="w-full max-w-5xl mx-auto bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 mt-6 mb-8 z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border-r-0 md:border-r border-brand-dark-alt/20 pr-0 md:pr-4 font-sans text-xs">
          <h4 className="font-display text-xs font-black text-purple-800 uppercase bg-brand-blue/20 px-2 py-0.5 rounded inline-block mb-1">🌟 Rocket Vectors & Trigonometric angles</h4>
          <p className="font-bold text-brand-dark-alt leading-relaxed">
            By angling the bracket launcher, you split thrust into horizontal power ($v_x$) and vertical push ($v_y$). A high launch angle targets extreme heights but doesn't fly far. An angle of 45 degrees perfectly balances both!
          </p>
        </div>
        <div className="font-sans text-xs">
          <h4 className="font-display text-xs font-black text-rose-800 uppercase bg-brand-coral/20 px-2 py-0.5 rounded inline-block mb-1">🪐 Gravitational Acceleration ($g$)</h4>
          <p className="font-bold text-brand-dark-alt leading-relaxed">
            Gravity is an invisible constant tractor-beam pulling massive objects back downwards. Big planets like Jupiter pull you with 2.5x standard Earth force, meaning your rockets need colossal fuel tanks to fly!
          </p>
        </div>
      </footer>

    </div>
  );
}
