/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ELEMENTS_LIST, COMPOUNDS_LIST, LAB_PUNS } from '../data';
import { ElementScience, CompoundScience, UserStats } from '../types';

interface ChemistryLabProps {
  stats: UserStats;
  onUpdateStats: (updater: (prev: UserStats) => UserStats) => void;
  onBack: () => void;
}

export default function ChemistryLab({ stats, onUpdateStats, onBack }: ChemistryLabProps) {
  // Current elements in the mixing beaker
  const [beakerMix, setBeakerMix] = useState<Record<string, number>>({});
  // Reaction result compound shown if successfully combined
  const [unlockedCompound, setUnlockedCompound] = useState<CompoundScience | null>(null);
  // Custom message displayed above the beaker
  const [professorSpeech, setProfessorSpeech] = useState<string>(
    "Welcome to the Synthesizer! Tap elements below to toss them into Doctor Beaker!"
  );
  // Visual explosion flare state
  const [isExploding, setIsExploding] = useState(false);
  const [isPouring, setIsPouring] = useState<string | null>(null);

  // Total atoms currently inside the flask
  const totalAtoms: number = Object.keys(beakerMix).reduce((sum, key) => sum + (beakerMix[key] || 0), 0);

  // Action to add an element to the mix
  const handleAddElement = (element: ElementScience) => {
    if (totalAtoms >= 8) {
      setProfessorSpeech("Whoa! My glass will burst if we squeeze in any more atoms! Try reacting them or clearing the flask!");
      return;
    }

    setIsPouring(element.symbol);
    setTimeout(() => setIsPouring(null), 300);

    setBeakerMix(prev => ({
      ...prev,
      [element.id]: (prev[element.id] || 0) + 1
    }));

    // Speak a fun fact
    setProfessorSpeech(`${element.name} added! ${element.funFact}`);
  };

  // Action to clear the current beaker mix
  const handleClearMix = () => {
    setBeakerMix({});
    setProfessorSpeech("Flask is squeaky clean! What exciting elements shall we mix now?");
  };

  // Run chemical reaction check
  const handleReact = () => {
    if (totalAtoms === 0) {
      setProfessorSpeech("The beaker is empty! Give me some juicy atoms to react!");
      return;
    }

    // Compare beakerMix state with each compound formula in list
    const foundCompound = COMPOUNDS_LIST.find(compound => {
      // Must match exactly: element IDs and counts
      const keysNeeded = Object.keys(compound.elementsNeeded);
      const keysMix = Object.keys(beakerMix).filter(k => beakerMix[k] > 0);

      if (keysNeeded.length !== keysMix.length) return false;

      return keysNeeded.every(key => beakerMix[key] === compound.elementsNeeded[key]);
    });

    if (foundCompound) {
      // Trigger temporary explosion flare or bubble shockwave
      setIsExploding(true);
      setTimeout(() => setIsExploding(false), 800);

      // Speak compound praise
      setProfessorSpeech(`${foundCompound.praise} We just synthesized ${foundCompound.name}!`);

      // Celebrate compound discovery
      setUnlockedCompound(foundCompound);

      // Save to global user statistics
      onUpdateStats(prev => {
        const alreadyFound = prev.discoveredCompounds.includes(foundCompound.name);
        const newScore = prev.score + (alreadyFound ? 20 : 150);
        const newStars = prev.stars + (alreadyFound ? 2 : 15);
        return {
          ...prev,
          score: newScore,
          stars: newStars,
          discoveredCompounds: alreadyFound
            ? prev.discoveredCompounds
            : [...prev.discoveredCompounds, foundCompound.name]
        };
      });
    } else {
      // Reaction fizzled out or caused a funny cartoon smoke puff
      setIsExploding(true);
      setTimeout(() => setIsExploding(false), 500);

      // Random lab pun or reminder to try again
      const randomPun = LAB_PUNS[Math.floor(Math.random() * LAB_PUNS.length)];
      setProfessorSpeech(`Fizzle... The atoms clashed but didn't bond! ${randomPun} Keep testing! Check counts!`);

      // Flash-shake effect or reduce atoms slightly could be added but just notify
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-brand-blue bg-pattern text-brand-dark p-4 md:p-6 flex flex-col font-sans">

      {/* Top Navigation Row */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 mb-4 z-10">
        <button
          id="btn-chem-back"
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
            <span className="material-symbols-outlined fill text-purple-600 text-2xl">science</span>
            <span className="font-display text-lg font-black">
              {stats.discoveredCompounds.length}/{COMPOUNDS_LIST.length} FOUND
            </span>
          </div>
        </div>
      </header>

      {/* Main Interactive Workstation Area */}
      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1 z-10">

        {/* Left Side: Professor Beaker Advice & Main Mixing Beaker */}
        <section className="lg:col-span-7 bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 md:p-6 flex flex-col justify-between min-h-[460px]">

          {/* Beaker Character Message bubbles */}
          <div className="relative bg-brand-surface p-4 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123] mb-6 flex gap-3 items-center">
            <div className="w-14 h-14 bg-white rounded-full border-2 border-brand-dark flex-shrink-0 overflow-hidden flex items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ"
                alt="Mini Mascot"
                className="w-12 h-12 object-cover"
              />
            </div>
            <p className="text-sm md:text-base font-bold text-brand-dark leading-snug">
              {professorSpeech}
            </p>
          </div>

          {/* Central Reactor Illustration Area */}
          <div className="flex-1 flex flex-col items-center justify-center relative my-4">

            {/* Saturated glowing particle elements float behind */}
            <div className={`absolute w-36 h-36 bg-cyan-400 rounded-full filter blur-3xl opacity-35 animate-pulse transition-all ${isExploding ? 'scale-175 bg-brand-coral opacity-70' : ''}`} />

            {/* Simulated Reactor Vessel Screen Graphics */}
            <div className="relative w-48 h-64 md:w-56 md:h-72">

              {/* Beaker Frame Container */}
              <div className="absolute inset-x-4 bottom-0 h-48 md:h-56 bg-brand-surface-high/30 border-t-2 border-x-4 border-b-8 border-brand-dark-alt rounded-b-[40px] rounded-t-[100px] overflow-hidden flex flex-col justify-end">

                {/* Colored Liquid Layer (height rises as totalAtoms increases) */}
                <div
                  className="w-full relative transition-all duration-300"
                  style={{
                    height: `${Math.min(15 + totalAtoms * 10, 85)}%`,
                    backgroundColor: isExploding ? '#ff4757' : totalAtoms > 0 ? '#5352ed' : 'transparent',
                    borderTop: totalAtoms > 0 ? '4px solid #ffffff' : 'none'
                  }}
                >
                  {/* Boiling Bubbles rise up when liquid contains atoms */}
                  {totalAtoms > 0 && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute bottom-2 left-[20%] w-4 h-4 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '1.2s' }} />
                      <div className="absolute bottom-6 left-[60%] w-3 h-3 bg-white/50 rounded-full animate-bounce" style={{ animationDuration: '0.8s' }} />
                      <div className="absolute bottom-12 left-[35%] w-5 h-5 bg-white/30 rounded-full animate-bounce" style={{ animationDuration: '1.6s' }} />
                      <div className="absolute bottom-8 right-[25%] w-4 h-4 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '1s' }} />
                    </div>
                  )}

                  {/* Visual labels of elements bobbing in water */}
                  <div className="absolute inset-0 flex flex-wrap gap-1.5 p-3 items-center justify-center pointer-events-none">
                    {Object.keys(beakerMix).map((sym) => {
                      const count = beakerMix[sym] || 0;
                      const el = ELEMENTS_LIST.find(e => e.symbol === sym);
                      return Array.from({ length: count }).map((_, idx) => (
                        <span
                          key={`${sym}-${idx}`}
                          className={`w-8 h-8 rounded-full border-2 border-brand-dark-alt ${el?.color || 'bg-brand-yellow'} text-white font-display text-xs font-black flex items-center justify-center animate-bounce shadow-md`}
                          style={{ animationDelay: `${(idx * 0.15).toFixed(2)}s` }}
                        >
                          {sym}
                        </span>
                      ));
                    })}
                  </div>
                </div>
              </div>

              {/* Slanted Beaker Neck */}
              <div className="absolute top-[15px] left-1/2 -translate-x-1/2 w-16 h-16 border-x-4 border-brand-dark-alt bg-brand-surface-high/20" />
              {/* Beaker Lip */}
              <div className="absolute top-[8px] left-1/2 -translate-x-1/2 w-20 h-4 border-4 border-brand-dark-alt bg-brand-surface-high rounded-full" />

              {/* Reaction element pour indicator animation */}
              {isPouring && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center">
                  <span className="text-xs bg-brand-dark text-white rounded px-2 font-mono font-bold">{isPouring}</span>
                  <div className="w-1.5 h-16 bg-white border-x-2 border-brand-dark animate-pulse" />
                </div>
              )}
            </div>
          </div>

          {/* Mixing Controls */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            <button
              id="btn-clear-flask"
              onClick={handleClearMix}
              className="bg-brand-surface border-4 border-brand-dark-alt text-brand-dark font-display text-base font-black py-3 rounded-2xl shadow-[0_4px_0_0_#333123] hover:bg-brand-surface-high active:translate-y-1 active:shadow-[0_1px_0_0_#333123] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">delete_sweep</span>
              CLEAR MIX
            </button>
            <button
              id="btn-trigger-react"
              onClick={handleReact}
              disabled={totalAtoms === 0}
              className={`font-display text-base font-black py-3 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer
                ${totalAtoms === 0
                  ? 'bg-zinc-300 border-4 border-zinc-400 text-zinc-500 cursor-not-allowed shadow-[0_4px_0_0_#aaa]'
                  : 'bg-brand-yellow border-4 border-brand-dark-alt text-brand-dark shadow-[0_4px_0_0_#dec800] hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_#dec800] active:translate-y-1 active:shadow-[0_1px_0_0_#dec800]'
                }
              `}
            >
              <span className="material-symbols-outlined fill text-lg">bolt</span>
              REACT! ⚡
            </button>
          </div>
        </section>

        {/* Right Side: Element Library Card */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 flex flex-col justify-between flex-1">

            <div>
              <h2 className="font-display text-xl font-black text-brand-dark mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined fill text-brand-blue">grid_view</span>
                ATOM SELECTOR
              </h2>

              {/* Elements grid selector button chips */}
              <div className="grid grid-cols-3 gap-3">
                {ELEMENTS_LIST.map((el) => {
                  const countInBeaker = beakerMix[el.id] || 0;
                  return (
                    <button
                      key={el.id}
                      onClick={() => handleAddElement(el)}
                      style={{ boxShadow: `0 4px 0 0 ${el.shadowColor}` }}
                      className={`relative border-2 border-brand-dark-alt rounded-2xl p-2 md:p-3 flex flex-col items-center justify-center select-none active:translate-y-1 cursor-pointer transition-transform hover:scale-102`}
                    >
                      {/* Beaker count indicator badge */}
                      {countInBeaker > 0 && (
                        <span className="absolute -top-2 -right-1.5 w-6 h-6 bg-brand-red border-2 border-brand-dark-alt text-white rounded-full font-display text-xs font-black flex items-center justify-center shadow-sm animate-bounce">
                          {countInBeaker}
                        </span>
                      )}

                      {/* Element Symbol circle */}
                      <span className={`w-11 w-11 shrink-0 rounded-full border-2 border-brand-dark-alt ${el.color} ${el.textColor} font-display text-lg font-black flex items-center justify-center shadow-inner`}>
                        {el.symbol}
                      </span>

                      <span className="font-display text-xs font-black text-brand-dark mt-2 text-center uppercase tracking-wider">
                        {el.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Informational Help Sheet */}
            <div className="mt-6 bg-brand-surface-high/40 p-4 border-2 border-brand-dark-alt rounded-2xl">
              <h3 className="font-display text-xs font-black uppercase text-brand-dark-alt mb-1 bg-brand-yellow/30 px-2 py-0.5 rounded-md inline-block">💡 Hint Formula Guide:</h3>
              <ul className="text-[13px] font-bold text-brand-dark-alt/90 space-y-1 mt-1 leading-tight">
                <li>• 💧 <strong className="text-blue-700">Water:</strong> hydrogen (H) x 2 + oxygen (O) x 1</li>
                <li>• 🧂 <strong className="text-amber-800">Salt:</strong> sodium (Na) x 1 + chlorine (Cl) x 1</li>
                <li>• 🫧 <strong className="text-red-700">Carbon Dioxide:</strong> carbon (C) x 1 + oxygen (O) x 2</li>
                <li>• 💥 <strong className="text-emerald-700">Methane Gas:</strong> carbon (C) x 1 + hydrogen (H) x 4</li>
                <li>• 🤪 <strong className="text-amber-600">Laughing Gas:</strong> nitrogen (N) x 2 + oxygen (O) x 1</li>
                <li>• 🌫️ <strong className="text-zinc-600">Carbon Monoxide:</strong> carbon (C) x 1 + oxygen (O) x 1</li>
              </ul>
            </div>
          </div>
        </section>

      </div>

      {/* Discovered Compounds Badge Shelf Grid */}
      <footer className="w-full max-w-5xl mx-auto bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] p-5 mt-6 mb-8 z-10">
        <h3 className="font-display text-lg font-black text-brand-dark mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined fill text-brand-yellow">workspace_premium</span>
          DISCOVERED COMPOUNDS ENCYCLOPEDIA ({stats.discoveredCompounds.length}/{COMPOUNDS_LIST.length})
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {COMPOUNDS_LIST.map((comp) => {
            const isDiscovered = stats.discoveredCompounds.includes(comp.name);
            return (
              <div
                key={comp.name}
                className={`border-2 border-brand-dark-alt rounded-2xl p-3 flex flex-col items-center justify-between text-center transition-all shadow-[0_3px_0_0_#1e1c10]
                  ${isDiscovered ? `${comp.bgClass} opacity-100` : 'bg-gray-100 opacity-60'}
                `}
              >
                <div
                  className="w-10 h-10 rounded-full border-2 border-brand-dark-alt flex items-center justify-center font-display text-sm font-black shadow-inner"
                  style={{ backgroundColor: isDiscovered ? comp.liquidColor : '#cbd5e1' }}
                >
                  <span className="text-white text-[11px] drop-shadow-[0_1.5px_0_#1e1c10]">{comp.formula}</span>
                </div>

                <div className="mt-2">
                  <h4 className="font-display text-xs font-black text-brand-dark truncate max-w-[120px]">
                    {isDiscovered ? comp.name : '???'}
                  </h4>
                  <p className="font-mono text-[9px] font-bold text-gray-500 uppercase mt-0.5">
                    {comp.formula}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </footer>

      {/* Reaction Reward Modal Celebration Overlay */}
      {unlockedCompound && (
        <div className="fixed inset-0 bg-brand-dark/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl border-4 border-brand-dark-alt shadow-[0_12px_0_0_#1e1c10] overflow-hidden p-6 text-center animate-float-medium font-sans">

            <div className="w-24 h-24 mx-auto rounded-full border-4 border-brand-dark-alt shadow-[0_4px_0_0_#1e1c10] flex items-center justify-center mb-4 relative overflow-hidden" style={{ backgroundColor: unlockedCompound.liquidColor }}>
              {/* Boiling celebratory bubbles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <span className="absolute bottom-2 left-4 w-3.5 h-3.5 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '1s' }} />
                <span className="absolute bottom-6 right-6 w-3.5 h-3.5 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '1.4s' }} />
              </div>

              <span className="font-display text-2xl font-black text-white drop-shadow-[0_2.5px_0_#1e1c10]">{unlockedCompound.formula}</span>
            </div>

            <p className="font-display text-xs font-black text-purple-600 tracking-wider uppercase mb-1">
              🌟 Eureka Discovery Unlocked! 🌟
            </p>
            <h3 className="font-display text-3xl font-black text-brand-dark mb-2">
              {unlockedCompound.name}
            </h3>

            <div className="bg-brand-surface p-3 rounded-2xl border-2 border-brand-dark-alt mb-4 text-xs font-bold text-brand-dark-alt leading-relaxed">
              {unlockedCompound.description}
            </div>

            <div className="bg-brand-green/25 px-4 py-2 rounded-xl mb-6 inline-flex items-center gap-2 border-2 border-emerald-500">
              <span className="material-symbols-outlined fill text-brand-yellow text-xl">stars</span>
              <span className="font-display text-sm font-black text-emerald-800">+15 STARS EARNED!</span>
            </div>

            <button
              id="btn-close-reward"
              onClick={() => setUnlockedCompound(null)}
              className="w-full bg-brand-yellow hover:bg-brand-yellow-dark text-brand-dark font-display text-base font-black py-3 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#dec800] active:translate-y-1 active:shadow-[0_1px_0_0_#dec800] transition-all cursor-pointer"
            >
              AWESOME! KEEP SCIENCING
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
