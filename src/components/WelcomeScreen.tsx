/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="relative min-h-screen w-full bg-brand-yellow-dark/95 bg-pattern flex flex-col items-center justify-center p-6 text-brand-dark select-none overflow-hidden font-sans">
      
      {/* Absolute Decorative Floating Elements - Hidden on mobile, beautiful on desktop */}
      <div className="absolute top-[12%] left-[8%] text-brand-red opacity-85 animate-float-slow z-10 hidden sm:block">
        <span className="material-symbols-outlined fill text-[80px]">science</span>
      </div>
      <div className="absolute top-[18%] right-[12%] text-brand-blue-dark opacity-85 animate-float-fast z-10 hidden sm:block">
        <span className="material-symbols-outlined fill text-[64px]">biotech</span>
      </div>
      <div className="absolute bottom-[22%] left-[15%] text-brand-dark-alt opacity-80 animate-float-medium z-10 hidden sm:block">
        <span className="material-symbols-outlined fill text-[72px]">emoji_objects</span>
      </div>
      <div className="absolute bottom-[16%] right-[8%] text-brand-red opacity-85 animate-float-slow z-10 hidden sm:block">
        <span className="material-symbols-outlined fill text-[90px]">rocket_launch</span>
      </div>

      {/* Main Container */}
      <main className="relative z-20 w-full max-w-[800px] flex flex-col items-center justify-center text-center">
        
        {/* Hero Mascot / Main Graphic Area */}
        <div className="relative w-48 h-48 md:w-60 md:h-60 mb-6">
          <div className="absolute inset-0 bg-white rounded-full shadow-[0_10px_0_0_#1e1c10] border-4 border-brand-dark-alt flex items-center justify-center overflow-hidden">
            <img 
              alt="Cartoon Science Beaker mascot" 
              className="w-full h-full object-cover select-none scale-102 transform transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ" 
            />
          </div>
          
          {/* Action sparkles/lights bouncing around beaker */}
          <span 
            className="material-symbols-outlined fill text-brand-blue absolute -top-3 -right-3 text-4xl animate-spin" 
            style={{ animationDuration: '3.5s' }}
          >
            stars
          </span>
          <span 
            className="material-symbols-outlined fill text-brand-red absolute bottom-3 -left-5 text-4xl animate-bounce"
            style={{ animationDuration: '2s' }}
          >
            bolt
          </span>
        </div>

        {/* Dynamic Title Container */}
        <div className="mb-8 relative max-w-lg">
          <h1 className="font-display text-5xl md:text-7xl font-black text-white tracking-tighter drop-shadow-[0_4px_0_#1e1c10] uppercase relative z-10">
            KINETIC LAB
          </h1>
          {/* Subtle offset drop-shadow replica for heavy cartoon outline contrast */}
          <h1 className="font-display text-5xl md:text-7xl font-black text-brand-dark-alt tracking-tighter uppercase absolute top-1.5 left-1 md:top-2 md:left-1.5 z-0 opacity-80 select-none">
            KINETIC LAB
          </h1>
          
          <div className="mt-5 inline-block bg-white px-6 py-2 rounded-full border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123]">
            <p className="font-body text-base md:text-lg font-black text-brand-dark">
              The Ultimate Science Adventure!
            </p>
          </div>
        </div>

        {/* Main interactive call-to-action */}
        <button 
          id="btn-start-game"
          onClick={onStart}
          className="bg-brand-red text-white font-display text-2xl md:text-3xl font-black px-12 py-5 rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#410008] hover:-translate-y-1.5 hover:shadow-[0_12px_0_0_#410008] active:translate-y-2 active:shadow-[0_2px_0_0_#410008] transition-all duration-150 animate-pulse-glow flex items-center gap-4 group cursor-pointer"
        >
          START 
          <span className="material-symbols-outlined fill text-4xl group-hover:translate-x-2 transition-transform">
            play_circle
          </span>
        </button>

        {/* Footer credits in clean code-font */}
        <p className="font-mono text-xs text-brand-dark/65 mt-16 font-semibold select-all">
          DEVELOPMENT PORTAL // USER: firola3.falcon@gmail.com
        </p>
      </main>
    </div>
  );
}
