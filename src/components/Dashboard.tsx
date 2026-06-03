/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LabScreen, UserStats } from '../types';
import { LAB_PUNS, COMPOUNDS_LIST, TRIVIA_QUESTIONS } from '../data';

interface DashboardProps {
  stats: UserStats;
  onNavigate: (screen: LabScreen) => void;
  onResetGame: () => void;
}

export default function Dashboard({ stats, onNavigate, onResetGame }: DashboardProps) {
  const [beakerSpeech, setBeakerSpeech] = useState<string>(
    "Welcome back, chief science explorer! Tap any zone card on the right to start your investigation!"
  );

  const triggerBeakerJoke = () => {
    const randomJoke = LAB_PUNS[Math.floor(Math.random() * LAB_PUNS.length)];
    setBeakerSpeech(`🧪 "Ah ha! ${randomJoke}"`);
  };

  // Compute completed level indicators
  const discoveredCompoundCount = stats.discoveredCompounds.length;
  const circuitsTestedCount = stats.completedCircuits.length;
  const maxRocketHeight = stats.highestRocketAltitude;

  return (
    <div className="relative min-h-screen w-full bg-brand-yellow bg-pattern text-brand-dark p-4 md:p-6 flex flex-col font-sans select-none overflow-x-hidden md:justify-center">
      
      {/* Decorative Floating items on background */}
      <div className="absolute top-[8%] left-[4%] text-brand-red opacity-50 animate-float-slow z-[1] hidden lg:block">
        <span className="material-symbols-outlined fill text-[56px]">science</span>
      </div>
      <div className="absolute top-[14%] right-[6%] text-brand-blue opacity-50 animate-float-fast z-[1] hidden lg:block">
        <span className="material-symbols-outlined fill text-[50px]">biotech</span>
      </div>
      
      {/* Container main chassis */}
      <main className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch z-10">
        
        {/* Left Column: Explorer Hub & Doctor Beaker Profile */}
        <section className="md:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 flex flex-col justify-between flex-1">
            
            <div>
              {/* Profile Card Header */}
              <div className="flex items-center gap-3 border-b-2 border-brand-dark-alt/10 pb-4 mb-4">
                <div className="w-14 h-14 bg-brand-blue border-2 border-brand-dark-alt rounded-full flex items-center justify-center text-white shrink-0 shadow-md">
                  <span className="material-symbols-outlined fill text-3xl">child_care</span>
                </div>
                <div>
                  <h2 className="font-display text-sm font-black text-gray-500 uppercase tracking-widest leading-none">LAB CHIEF PORTAL</h2>
                  <h2 className="font-display text-lg font-black text-brand-dark truncate mt-1">Science Cadet Explorer</h2>
                </div>
              </div>

              {/* Major Scoreboards columns */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-brand-surface border-2 border-brand-dark-alt rounded-2xl p-3 text-center shadow-[0_3px_0_0_#1e1c10]">
                  <span className="material-symbols-outlined fill text-brand-yellow text-3xl drop-shadow-[0_2.5px_0_#1e1c10]">grade</span>
                  <h3 className="font-display text-xs font-black text-gray-500 uppercase tracking-wider mt-1">CADET SCORE</h3>
                  <p className="font-display text-lg font-black text-brand-dark mt-0.5">{stats.score} XP</p>
                </div>

                <div className="bg-brand-surface border-2 border-brand-dark-alt rounded-2xl p-3 text-center shadow-[0_3px_0_0_#1e1c10]">
                  <span className="material-symbols-outlined fill text-amber-500 text-3xl">stars</span>
                  <h3 className="font-display text-xs font-black text-gray-500 uppercase tracking-wider mt-1">STARS EARNED</h3>
                  <p className="font-display text-lg font-black text-brand-dark mt-0.5">{stats.stars} STARS</p>
                </div>
              </div>

              {/* Doctor Beaker Mascot Advice Bubble */}
              <div className="bg-brand-surface-high/35 p-4 rounded-2xl border-2 border-brand-dark-alt mb-6 text-center shadow-inner relative flex flex-col items-center">
                <div className="relative w-24 h-24 mb-3 animate-float-medium cursor-pointer" onClick={triggerBeakerJoke} title="Tap me to bubble up a joke!">
                  <div className="absolute inset-0 bg-white rounded-full border-2 border-brand-dark-alt shadow-inner flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ"
                      alt="Doctor Beaker"
                      className="w-20 h-20 object-cover scale-102"
                    />
                  </div>
                  <span className="material-symbols-outlined fill text-brand-red absolute -top-1.5 -right-1 text-2xl animate-pulse">bolt</span>
                </div>

                <p className="text-xs font-bold leading-normal text-brand-dark-alt/95 max-w-[210px] md:max-w-none text-center">
                  {beakerSpeech}
                </p>
                
                <button
                  id="btn-beaker-joke"
                  onClick={triggerBeakerJoke}
                  className="bg-brand-purple hover:bg-brand-purple/90 text-white text-[10px] font-display font-black tracking-widest px-3.5 py-1.5 rounded-full border-2 border-brand-dark-alt shadow-[0_2px_0_0_#1e1c10] mt-3 active:translate-y-0.5 cursor-pointer uppercase"
                >
                  🧪 INJECT BIOLOGY JOKE!
                </button>
              </div>
            </div>

            {/* Achievement Ribbon checklist */}
            <div className="bg-brand-surface p-4 border-2 border-brand-dark shadow-[0_3.5px_0_0_#333123] rounded-2xl text-[12px] font-bold text-brand-dark-alt space-y-2.5">
              <h4 className="font-display text-xs font-black uppercase text-brand-dark-alt mb-1.5 border-b pb-1 border-brand-dark-alt/15 flex items-center gap-1">
                <span className="material-symbols-outlined fill text-brand-yellow text-base">emoji_events</span>
                ACADEMY LAB MILESTONES:
              </h4>
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${discoveredCompoundCount >= 1 ? 'text-brand-green fill' : 'text-zinc-300'}`}>
                  check_circle
                </span>
                <span>Forge index compound water (H₂O)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${circuitsTestedCount >= 2 ? 'text-brand-green fill' : 'text-zinc-300'}`}>
                  check_circle
                </span>
                <span>Bridge 2+ unique electric loops</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${maxRocketHeight >= 300 ? 'text-brand-green fill' : 'text-zinc-300'}`}>
                  check_circle
                </span>
                <span>Launch rocket past 300 altitude</span>
              </div>
            </div>

          </div>
        </section>

        {/* Right Column: Mission cards selection board */}
        <section className="md:col-span-7 flex flex-col justify-between gap-4">
          
          <div className="space-y-4">
            
            <h1 className="font-display text-2xl md:text-3xl font-black text-white drop-shadow-[0_3px_0_#1e1c10] uppercase flex items-center gap-2 px-1">
              <span className="material-symbols-outlined fill text-brand-yellow text-3xl animate-spin" style={{ animationDuration: '6s' }}>science</span>
              CHOOSE YOUR RESEARCH MISSION:
            </h1>

            {/* 1. Atom Synthesizer (Chemistry) */}
            <button
              id="dash-btn-mixer"
              onClick={() => onNavigate('mixer')}
              className="w-full bg-white text-left p-4 rounded-3xl border-4 border-brand-dark-alt shadow-[0_6px_0_0_#333123] hover:shadow-[0_8px_0_0_#333123] hover:-translate-y-1 active:translate-y-1 active:shadow-[0_1.5px_0_0_#333123] transition-all flex gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-purple-500 rounded-2xl border-2 border-brand-dark-alt shadow-[0_3px_0_0_#1e1c10] flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined fill text-3xl animate-bounce" style={{ animationDuration: '3s' }}>science</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2.5">
                  <h3 className="font-display text-base md:text-lg font-black text-brand-dark">🧪 SUBSTANCE SYNTHESIZER</h3>
                  <span className="font-mono text-[10px] bg-purple-100 text-purple-800 font-extrabold px-2 py-0.5 rounded border border-purple-200 uppercase shrink-0">CHEMISTRY LAB</span>
                </div>
                <p className="text-xs text-gray-500 font-bold mt-1 leading-normal">
                  Inject carbon, hydrogen, and reactive sodium into the boiling flask! Discover compound formulas.
                </p>
                <div className="font-display text-[10px] text-purple-700 font-black uppercase mt-2">
                  STATUS: {discoveredCompoundCount}/6 COMPOUNDS UNLOCKED
                </div>
              </div>
            </button>

            {/* 2. Electron Highway (Physics Electrical Loop) */}
            <button
              id="dash-btn-circuit"
              onClick={() => onNavigate('circuit')}
              className="w-full bg-white text-left p-4 rounded-3xl border-4 border-brand-dark-alt shadow-[0_6px_0_0_#333123] hover:shadow-[0_8px_0_0_#333123] hover:-translate-y-1 active:translate-y-1 active:shadow-[0_1.5px_0_0_#333123] transition-all flex gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-brand-yellow rounded-2xl border-2 border-brand-dark-alt shadow-[0_3px_0_0_#ffe600] flex items-center justify-center text-brand-dark shrink-0">
                <span className="material-symbols-outlined fill text-3xl animate-pulse">bolt</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2.5">
                  <h3 className="font-display text-base md:text-lg font-black text-brand-dark">⚡ ELECTRON HIGHWAY</h3>
                  <span className="font-mono text-[10px] bg-yellow-100 text-yellow-700 font-extrabold px-2 py-0.5 rounded border border-yellow-200 uppercase shrink-0">PHYSICS CIRCUIT</span>
                </div>
                <p className="text-xs text-gray-500 font-bold mt-1 leading-normal">
                  Test if saltwater, rubber eraser, or gold rings let electricity flow! Power-up turbines and glowing lightbulbs.
                </p>
                <div className="font-display text-[10px] text-amber-700 font-black uppercase mt-2">
                  STATUS: {circuitsTestedCount} CIRCUIT TESTS RECORDED
                </div>
              </div>
            </button>

            {/* 3. Kinetic Launcher (Project motion rocket) */}
            <button
              id="dash-btn-launcher"
              onClick={() => onNavigate('launcher')}
              className="w-full bg-white text-left p-4 rounded-3xl border-4 border-brand-dark-alt shadow-[0_6px_0_0_#333123] hover:shadow-[0_8px_0_0_#333123] hover:-translate-y-1 active:translate-y-1 active:shadow-[0_1.5px_0_0_#333123] transition-all flex gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-pink-500 rounded-2xl border-2 border-brand-dark-alt shadow-[0_3px_0_0_#1e1c10] flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined fill text-3xl animate-float-fast">rocket_launch</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2.5">
                  <h3 className="font-display text-base md:text-lg font-black text-brand-dark">🚀 GRAVITY LAUNCHPAD</h3>
                  <span className="font-mono text-[10px] bg-pink-100 text-pink-700 font-extrabold px-2 py-0.5 rounded border border-pink-200 uppercase shrink-0">KINETIC SIM</span>
                </div>
                <p className="text-xs text-gray-500 font-bold mt-1 leading-normal">
                  Customize release angles and thrust power. Orbit your flask-rocket around Moon and Jupiter gravity constants!
                </p>
                <div className="font-display text-[10px] text-pink-700 font-black uppercase mt-2">
                  STATUS: TOP PROPULSION HEIGHT: {maxRocketHeight}M
                </div>
              </div>
            </button>

            {/* 4. Eureka Trivia Show quiz */}
            <button
              id="dash-btn-trivia"
              onClick={() => onNavigate('trivia')}
              className="w-full bg-white text-left p-4 rounded-3xl border-4 border-brand-dark-alt shadow-[0_6px_0_0_#333123] hover:shadow-[0_8px_0_0_#333123] hover:-translate-y-1 active:translate-y-1 active:shadow-[0_1.5px_0_0_#333123] transition-all flex gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 bg-sky-500 rounded-2xl border-2 border-brand-dark-alt shadow-[0_3px_0_0_#1e1c10] flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined fill text-3xl">psychology</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2.5">
                  <h3 className="font-display text-base md:text-lg font-black text-brand-dark">🧠 EUREKA TRIVIA quiz</h3>
                  <span className="font-mono text-[10px] bg-sky-100 text-sky-700 font-extrabold px-2 py-0.5 rounded border border-sky-200 uppercase shrink-0">BRAIN WAVES</span>
                </div>
                <p className="text-xs text-gray-500 font-bold mt-1 leading-normal">
                  Put your lab cadet theories to the test in a fast-paced game. Achieve a core streak to double rewards!
                </p>
                <div className="font-display text-[10px] text-sky-700 font-black uppercase mt-2">
                  STATUS: ACTIVE MULTIPLIER STREAK: {stats.triviaCorrectStreak}X
                </div>
              </div>
            </button>

          </div>

          {/* Reset button action */}
          <div className="mt-2 text-right">
            <button 
              id="btn-reset-cadet"
              onClick={() => {
                if (window.confirm("Do you want to reset all your chemistry and physics cadet progress?")) {
                  onResetGame();
                  setBeakerSpeech("Data deleted! Back to square one, cadet. Let's do some research!");
                }
              }}
              className="text-[11px] font-mono font-black text-brand-red uppercase tracking-widest hover:underline cursor-pointer border border-brand-dark-alt/25 rounded px-3 py-1.5 hover:bg-white bg-brand-surface"
            >
              ☠️ RESET CADET PROFILE DATA
            </button>
          </div>

        </section>

      </main>

    </div>
  );
}
