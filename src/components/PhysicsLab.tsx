/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserStats } from '../types';

interface PhysicsLabProps {
  stats: UserStats;
  onUpdateStats: (updater: (prev: UserStats) => UserStats) => void;
  onBack: () => void;
}

interface TestObject {
  id: string;
  name: string;
  icon: string;
  isConductor: boolean;
  type: 'excellent' | 'good' | 'faint' | 'insulator';
  description: string;
  fact: string;
}

const TEST_OBJECTS: TestObject[] = [
  {
    id: 'copper',
    name: 'Copper Wire',
    icon: 'cable',
    isConductor: true,
    type: 'excellent',
    description: 'A shiny orange metal wire loaded with super loose electrons!',
    fact: 'Copper gets used in almost all house power cords because it lets electric current zoom straight through!'
  },
  {
    id: 'gold',
    name: 'Gold Ring',
    icon: 'brightness_low',
    isConductor: true,
    type: 'excellent',
    description: 'Heavy gold metal coin or luxury jewelry band.',
    fact: 'Gold is actually a superior conductor and never rusts, but it is way too expensive for normal extension wires!'
  },
  {
    id: 'saltwater',
    name: 'Salt Water',
    icon: 'water_do',
    isConductor: true,
    type: 'good',
    description: 'A glass flask of water mixed with salty table granules.',
    fact: 'While pure water is a poor conductor, dissolving salt releases sodium and chlorine ions which ferry current easily!'
  },
  {
    id: 'eraser',
    name: 'Rubber Eraser',
    icon: 'layers',
    isConductor: false,
    type: 'insulator',
    description: 'A soft, squidgy school eraser block.',
    fact: 'Rubber atoms hold onto their valence electrons with a tight grip, blockading any electrical waves trying to cross.'
  },
  {
    id: 'spoon',
    name: 'Plastic Spoon',
    icon: 'soup_kitchen',
    isConductor: false,
    type: 'insulator',
    description: 'A humble plastic disposable soup spoon.',
    fact: 'Plastics are marvelous insulators because their long polymer chains keep charge stationary, protecting you from shock!'
  },
  {
    id: 'wood',
    name: 'Damp Wood',
    icon: 'forest',
    isConductor: true,
    type: 'faint',
    description: 'A moist wooden test stick right out of the swamp.',
    fact: 'Dry wood blocks charge, but water inside damp wood carries a faint trickle of current. Watch out for lightning on wet trees!'
  }
];

export default function PhysicsLab({ stats, onUpdateStats, onBack }: PhysicsLabProps) {
  const [selectedDevice, setSelectedDevice] = useState<'lightbulb' | 'fan' | 'speaker'>('lightbulb');
  const [activeMaterial, setActiveMaterial] = useState<TestObject>(TEST_OBJECTS[0]);
  const [isSwitchClosed, setIsSwitchClosed] = useState<boolean>(false);
  const [professorSpeech, setProfessorSpeech] = useState<string>(
    "Wire up the Electron Highway! Place active materials in the bridge and flip the power lever!"
  );

  const isCurrentFlowing = isSwitchClosed && activeMaterial.isConductor;

  const handleToggleSwitch = () => {
    const nextState = !isSwitchClosed;
    setIsSwitchClosed(nextState);

    if (nextState) {
      if (activeMaterial.isConductor) {
        setProfessorSpeech(
          `Success! Current flows! The active ${activeMaterial.name} conducts electrons. Fun fact: ${activeMaterial.fact}`
        );
        // Reward some star points for successfully powering up!
        onUpdateStats(prev => {
          const key = `${selectedDevice}_${activeMaterial.id}`;
          const alreadyTried = prev.completedCircuits.includes(key);
          return {
            ...prev,
            score: prev.score + (alreadyTried ? 5 : 40),
            stars: prev.stars + (alreadyTried ? 0 : 5),
            completedCircuits: alreadyTried ? prev.completedCircuits : [...prev.completedCircuits, key]
          };
        });
      } else {
        setProfessorSpeech(
          `Lever is locked down, but no power! The ${activeMaterial.name} is an INSULATOR. Electrons cannot pass.`
        );
      }
    } else {
      setProfessorSpeech("Lever open. The circuit is split - electrons are stuck resting at their battery base.");
    }
  };

  const handleSelectMaterial = (material: TestObject) => {
    setActiveMaterial(material);
    if (isSwitchClosed && material.isConductor) {
      setProfessorSpeech(`Material hot-swapped! ${material.name} conducts easily. ${material.fact}`);
    } else if (isSwitchClosed && !material.isConductor) {
      setProfessorSpeech(`Power lost! ${material.name} blocks electrons completely as an insulator. ${material.fact}`);
    } else {
      setProfessorSpeech(`${material.name} hooked up! ${material.description}`);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-brand-blue bg-pattern text-brand-dark p-4 md:p-6 flex flex-col font-sans">
      
      {/* Top Header */}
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
            <span className="material-symbols-outlined fill text-brand-red text-2xl">bolt</span>
            <span className="font-display text-lg font-black">
              {stats.completedCircuits.length} CIRCUITS TESTED
            </span>
          </div>
        </div>
      </header>

      {/* Interactive Desk layout */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1 z-10">
        
        {/* Playable Grid Visualizer */}
        <section className="lg:col-span-8 bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 md:p-6 flex flex-col justify-between min-h-[480px]">
          
          {/* Advice Bubble */}
          <div className="relative bg-brand-surface p-4 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123] mb-6 flex gap-3 items-center">
            <div className="w-14 h-14 bg-white rounded-full border-2 border-brand-dark flex-shrink-0 overflow-hidden flex items-center justify-center">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ"
                alt="Mascot Beaker"
                className="w-12 h-12 object-cover"
              />
            </div>
            <p className="text-sm md:text-base font-bold text-brand-dark leading-snug">
              {professorSpeech}
            </p>
          </div>

          {/* Interactive Copper Circuit Schematic Graphics */}
          <div className="flex-1 bg-brand-surface-high/20 border-4 border-dashed border-brand-dark-alt/30 rounded-2xl p-6 relative flex flex-col items-center justify-center min-h-[260px] overflow-hidden">
            
            {/* Ambient circuit glow animation when on */}
            {isCurrentFlowing && (
              <div className="absolute inset-0 bg-brand-yellow/5 animate-pulse pointer-events-none" />
            )}

            {/* Loop current wire lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M 120 180 L 120 70 L 220 70 M 270 70 L 400 70 L 400 180 L 320 180 M 200 180 L 120 180" 
                fill="none" 
                stroke={isCurrentFlowing ? '#ffe600' : '#4b4731'} 
                strokeWidth="8"
                strokeLinecap="round"
                className="transition-colors duration-300"
              />
              {/* Dynamic little flowing dot particles when on! */}
              {isCurrentFlowing && (
                <circle r="6" fill="#ffffff" className="animate-pulse" style={{ filter: 'drop-shadow(0 0 4px #ffe600)' }}>
                  <animateMotion 
                    dur={activeMaterial.type === 'faint' ? '3s' : '1.2s'} 
                    repeatCount="indefinite" 
                    path="M 120 180 L 120 70 L 220 70 M 270 70 L 400 70 L 400 180 L 320 180 M 200 180 L 120 180" 
                  />
                </circle>
              )}
            </svg>

            {/* Subcomponents rendering along the wire paths: */}
            <div className="relative w-full h-full flex flex-col md:flex-row items-center justify-between px-8 gap-8">
              
              {/* 1. Heavy Battery (Power Source) */}
              <div className="flex flex-col items-center gap-1 z-10 bg-white p-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#1e1c10] w-[130px] shrink-0">
                <span className="font-display text-[10px] font-black uppercase text-brand-blue-dark">DC BATTERY</span>
                <div className="relative w-20 h-10 bg-brand-blue rounded-lg border-2 border-brand-dark-alt flex items-center justify-between px-2 font-display text-xs font-black text-white shadow-inner">
                  <span>-</span>
                  <div className="w-1.5 h-6 bg-yellow-400 absolute left-full top-2 rounded-r-md border-y-2 border-r-2 border-brand-dark-alt" />
                  <span className="text-[10px]">1.5 VOLT</span>
                  <span>+</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2.5 h-2.5 bg-brand-green rounded-full animate-ping" />
                  <span className="text-[9px] font-bold text-gray-500">CHARGE LIVE</span>
                </div>
              </div>

              {/* 2. Interactive Lever Knife Switch */}
              <div className="flex flex-col items-center gap-1 z-10 bg-white p-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#1e1c10] w-[130px] shrink-0">
                <span className="font-display text-[10px] font-black uppercase text-brand-dark-alt">POWER SWITCH</span>
                <button 
                  onClick={handleToggleSwitch}
                  className="relative w-20 h-10 bg-brand-surface rounded-lg border-2 border-brand-dark-alt flex items-center justify-center transition-all cursor-pointer select-none"
                >
                  <div className={`w-3 h-3 rounded-full bg-brand-dark-alt`} />
                  {/* Visual moving metal lever */}
                  <div 
                    className={`absolute bottom-3 left-[28px] w-4 h-12 bg-zinc-400 border-2 border-brand-dark-alt rounded-t-md origin-bottom transition-transform duration-300
                      ${isSwitchClosed ? 'rotate-90 scale-x-105 bg-brand-green' : '-rotate-42'}
                    `}
                  />
                </button>
                <span className={`text-[11px] font-black mt-1 uppercase ${isSwitchClosed ? 'text-brand-green' : 'text-brand-red'}`}>
                  {isSwitchClosed ? 'CLOSED (ON)' : 'OPEN (OFF)'}
                </span>
              </div>

              {/* 3. MATERIAL BRIDGE SLOT */}
              <div className="flex flex-col items-center gap-1 z-10 bg-white p-3 rounded-2xl border-4 border-brand-red shadow-[0_4px_0_0_#410008] w-[140px] shrink-0">
                <span className="font-display text-[10px] font-black uppercase text-brand-red">TEST CONDUCTOR</span>
                <div className="w-11 h-11 bg-brand-surface-high/30 rounded-full border-2 border-dashed border-brand-dark flex items-center justify-center text-brand-red animate-pulse">
                  <span className="material-symbols-outlined text-2xl">{activeMaterial.icon}</span>
                </div>
                <span className="font-display text-xs font-black text-brand-dark mt-1 text-center truncate max-w-[124px]">
                  {activeMaterial.name}
                </span>
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${activeMaterial.isConductor ? 'bg-brand-green/20 text-emerald-800' : 'bg-brand-coral/20 text-brand-red'}`}>
                  {activeMaterial.isConductor ? (activeMaterial.type === 'faint' ? 'Weak-con' : 'Conductor') : 'Insulator'}
                </span>
              </div>

              {/* 4. Active Target Output Device */}
              <div className="flex flex-col items-center gap-1 z-10 bg-white p-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#1e1c10] w-[130px] shrink-0">
                <span className="font-display text-[10px] font-black uppercase text-brand-blue-dark">OUTPUT TERMINAL</span>
                
                {/* Visual representations of active terminal output: */}
                <div className="w-16 h-12 flex items-center justify-center">
                  {selectedDevice === 'lightbulb' && (
                    <div className="relative">
                      <span className={`material-symbols-outlined text-4xl transition-all duration-300
                        ${isCurrentFlowing 
                          ? (activeMaterial.type === 'faint' ? 'text-yellow-400 fill animate-pulse scale-110 drop-shadow-[0_0_6px_#ffe600]' : 'text-brand-yellow fill scale-120 drop-shadow-[0_0_15px_#ffe600]') 
                          : 'text-zinc-400'
                        }
                      `}>
                        lightbulb
                      </span>
                      {isCurrentFlowing && (
                        <div className="absolute -top-1 -left-1 w-10 h-10 bg-brand-yellow/20 rounded-full animate-ping pointer-events-none" />
                      )}
                    </div>
                  )}

                  {selectedDevice === 'fan' && (
                    <div className="relative">
                      <span className={`material-symbols-outlined text-4xl block transition-transform
                        ${isCurrentFlowing ? 'animate-spin text-brand-green' : 'text-zinc-400'}
                      `}
                      style={{ animationDuration: activeMaterial.type === 'faint' ? '1s' : '0.2s' }}
                      >
                        mode_fan
                      </span>
                    </div>
                  )}

                  {selectedDevice === 'speaker' && (
                    <div className="relative">
                      <span className={`material-symbols-outlined text-4xl transition-all
                        ${isCurrentFlowing ? 'text-brand-red fill scale-110 animate-bounce' : 'text-zinc-400'}
                      `}>
                        volume_up
                      </span>
                      {isCurrentFlowing && (
                        <span className="absolute -right-3 top-0 text-[10px] bg-red-500 text-white font-bold p-1 rounded animate-ping">
                          BUZZ
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Sub-selector buttons inside the item node */}
                <div className="flex gap-1 mt-1 border-t pt-1 border-gray-100 w-full justify-center">
                  <button 
                    onClick={() => setSelectedDevice('lightbulb')}
                    className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${selectedDevice === 'lightbulb' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}
                    title="Lightbulb Output"
                  >
                    💡
                  </button>
                  <button 
                    onClick={() => setSelectedDevice('fan')}
                    className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${selectedDevice === 'fan' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}
                    title="Turbine Fan"
                  >
                    🌀
                  </button>
                  <button 
                    onClick={() => setSelectedDevice('speaker')}
                    className={`w-5 h-5 rounded flex items-center justify-center text-[10px] ${selectedDevice === 'speaker' ? 'bg-brand-blue text-white' : 'bg-gray-100 text-gray-500'}`}
                    title="Laser Speaker Alarm"
                  >
                    🔊
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Right Side: Material Library Selection Card */}
        <section className="lg:col-span-4 bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 flex flex-col justify-between">
          
          <div>
            <h2 className="font-display text-lg font-black text-brand-dark mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined fill text-brand-blue">inventory_2</span>
              BRIDGE MATERIAL
            </h2>
            <p className="text-[13px] text-brand-dark-alt/80 font-bold mb-4 leading-tight">
              Test whether these items block electrons (insulators) or let charge sprint past (conductors)!
            </p>

            {/* List Selection items */}
            <div className="space-y-2.5">
              {TEST_OBJECTS.map((obj) => {
                const isSelected = activeMaterial.id === obj.id;
                return (
                  <button
                    key={obj.id}
                    onClick={() => handleSelectMaterial(obj)}
                    className={`w-full p-2.5 border-2 rounded-2xl flex items-center gap-3 active:translate-y-0.5 cursor-pointer text-left transition-colors
                      ${isSelected 
                        ? 'border-brand-purple bg-brand-surface shadow-[0_3px_0_0_#5352ed]' 
                        : 'border-brand-dark-alt/25 hover:border-brand-dark-alt shadow-[0_3px_0_0_#ccc]'
                      }
                    `}
                  >
                    <div className={`w-9 h-9 rounded-xl border-2 border-brand-dark-alt flex items-center justify-center text-white shrink-0
                      ${isSelected ? 'bg-brand-purple' : 'bg-gray-400'}
                    `}>
                      <span className="material-symbols-outlined text-lg">{obj.icon}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-xs font-black text-brand-dark truncate">
                        {obj.name}
                      </h4>
                      <p className="text-[10px] font-bold text-gray-500 truncate">
                        {obj.isConductor ? (obj.type === 'faint' ? 'Weak' : 'Conductor') : 'Insulator'}
                      </p>
                    </div>

                    {isSelected && (
                      <span className="material-symbols-outlined fill text-brand-purple text-lg select-none">
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 bg-brand-blue/15 p-3 border-2 border-brand-dark-alt rounded-2xl text-[11px] font-bold leading-normal text-brand-dark-alt">
            <span className="bg-brand-purple/20 text-brand-purple px-1.5 py-0.2 rounded font-black mr-1 inline-block">💡 FACTOID</span>
            {activeMaterial.description} {activeMaterial.fact}
          </div>

        </section>

      </div>

      {/* Secondary Bottom informative component showing electrical definitions */}
      <footer className="w-full max-w-5xl mx-auto bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 mt-6 mb-8 z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border-r-0 md:border-r border-brand-dark-alt/20 pr-0 md:pr-4">
          <h4 className="font-display text-xs font-black text-emerald-800 uppercase bg-brand-green/20 px-2 py-0.5 rounded inline-block mb-1">⚡ Conductors</h4>
          <p className="text-[12px] font-bold text-brand-dark-alt leading-relaxed">
            Metals like Copper, Gold, and Silver have plenty of "free" untethered electrons vibrating in their outer rings. That means negative charge can slide effortlessly from atom to atom upon battery force!
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-black text-red-800 uppercase bg-brand-coral/20 px-2 py-0.5 rounded inline-block mb-1">🛑 Insulators</h4>
          <p className="text-[12px] font-bold text-brand-dark-alt leading-relaxed">
            Plastics, wood, and rubbers hold their atoms intensely close. With no mobile electrons available, electric currents hit an absolute brick wall, keeping the terminals safe and insulated.
          </p>
        </div>
      </footer>

    </div>
  );
}
