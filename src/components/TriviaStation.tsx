/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TRIVIA_QUESTIONS, LAB_PUNS } from '../data';
import { TriviaQuestion, UserStats } from '../types';

interface TriviaStationProps {
  stats: UserStats;
  onUpdateStats: (updater: (prev: UserStats) => UserStats) => void;
  onBack: () => void;
}

export default function TriviaStation({ stats, onUpdateStats, onBack }: TriviaStationProps) {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [doctorComment, setDoctorComment] = useState<string>(
    "Prove your scientific mettle! Every right answer charges up your streak accumulator!"
  );

  const question: TriviaQuestion = TRIVIA_QUESTIONS[currentIdx] || TRIVIA_QUESTIONS[0];

  const handleSelectAnswer = (index: number) => {
    if (hasAnswered) return;
    setSelectedAns(index);
    setHasAnswered(true);

    const isCorrect = index === question.correctIndex;
    
    if (isCorrect) {
      const commentIdx = Math.floor(Math.random() * LAB_PUNS.length);
      setDoctorComment(`✨ incredible! ${LAB_PUNS[commentIdx]} That is exactly right!`);
      
      // Update stats
      onUpdateStats(prev => {
        const nextStreak = prev.triviaCorrectStreak + 1;
        const multiplier = nextStreak > 3 ? 1.5 : 1.0;
        const pts = Math.floor(question.points * multiplier);
        return {
          ...prev,
          score: prev.score + pts,
          stars: prev.stars + (nextStreak % 2 === 0 ? 3 : 1), // Bonus stars for double streaks!
          triviaCorrectStreak: nextStreak
        };
      });
    } else {
      setDoctorComment(`Awh, fizzle! That wasn't the right molecule, but we learn through failures! Check the formula rationale below.`);
      onUpdateStats(prev => ({
        ...prev,
        triviaCorrectStreak: 0
      }));
    }
  };

  const handleNext = () => {
    setSelectedAns(null);
    setHasAnswered(false);
    setDoctorComment("Onto the next mystery of nature! Keep your proton charge high!");

    if (currentIdx < TRIVIA_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Loop back to start or complete quiz
      setCurrentIdx(0);
      setDoctorComment("Superb work! You completed our science quiz loop, let's try some fresh ones!");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-brand-blue bg-pattern text-brand-dark p-4 md:p-6 flex flex-col font-sans">
      
      {/* Top Header Navigation */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-4 mb-4 z-10">
        <button 
          id="btn-trivia-back"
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
            <span className="material-symbols-outlined fill text-brand-purple text-2xl">local_fire_department</span>
            <span className="font-display text-lg font-black">
              STREAK: {stats.triviaCorrectStreak}
            </span>
          </div>
        </div>
      </header>

      {/* Main interactive cards workspace */}
      <main className="w-full max-w-3xl mx-auto flex-1 flex flex-col justify-center items-center z-10 mt-2">
        
        {/* Doctor comment block */}
        <div className="w-full relative bg-brand-surface p-4 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#333123] mb-6 flex gap-3 items-center">
          <div className="w-14 h-14 bg-white rounded-full border-2 border-brand-dark flex-shrink-0 overflow-hidden flex items-center justify-center">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdk0Vaf3J2S1jQewcGsmDNrNPOhb-GFXidugwo1WkR7ApzX3jZZdnQNj0STspJYlxcs9D-OvtyIdIDbAFbThtslO0JVIMRc6MOmTk4a2o4tE-V51pN8hxPX2gjdCUOHjLtXCAiufJYuiI8lEDbg_kpQWlQ9K2iVGZq6xdk7iYct8BIqVT0PGSBskIuhDUXaB3Thxcuh6EwJ3nW0Pg7hDgu8mPOd5y9begLnshO6gtzj1XY4VR2wE93nOvl0Qg48vaJJQeX41vn4cQ"
              alt="Mascot Avatar"
              className="w-12 h-12 object-cover"
            />
          </div>
          <p className="text-sm md:text-base font-bold text-brand-dark leading-snug">
            {doctorComment}
          </p>
        </div>

        {/* Trivia card block */}
        <div className="w-full bg-white rounded-3xl border-4 border-brand-dark-alt shadow-[0_8px_0_0_#333123] overflow-hidden p-5 md:p-8 relative">
          
          {/* Top category ribbon */}
          <div className="flex justify-between items-center mb-6">
            <span className="bg-brand-purple text-white font-display text-[10px] md:text-xs font-black px-3.5 py-1.5 rounded-full uppercase border-2 border-brand-dark-alt shadow-[0_2px_0_0_#1e1c10]">
              CATEGORY: {question.category}
            </span>
            <span className="font-mono text-xs font-black text-gray-500">
              QUESTION {currentIdx + 1} OF {TRIVIA_QUESTIONS.length}
            </span>
          </div>

          {/* Core Question text */}
          <h2 className="font-display text-xl md:text-2xl font-black text-brand-dark leading-snug mb-8">
            {question.question}
          </h2>

          {/* Interactive options chip array */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.options.map((opt, optIdx) => {
              const isSelected = selectedAns === optIdx;
              const isCorrectTarget = optIdx === question.correctIndex;
              const completedAns = hasAnswered;

              let btnStyle = 'border-brand-dark-alt/30 hover:border-brand-dark-alt shadow-[0_4px_0_0_#ddd] bg-white';
              
              if (completedAns) {
                if (isCorrectTarget) {
                  btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-[0_4px_0_0_#15803d]';
                } else if (isSelected) {
                  // User chose it but it was incorrect!
                  btnStyle = 'border-brand-coral bg-rose-50 text-rose-950 shadow-[0_4px_0_0_#b9082c]';
                } else {
                  // Unselected neutral blocks
                  btnStyle = 'opacity-40 border-gray-200 bg-gray-50 text-gray-400';
                }
              } else {
                if (isSelected) {
                  btnStyle = 'border-brand-purple bg-purple-50 text-purple-900 shadow-[0_4px_0_0_#5352ed]';
                }
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectAnswer(optIdx)}
                  disabled={completedAns}
                  className={`p-4 md:p-5 border-2 rounded-2xl flex items-center gap-3 active:translate-y-0.5 cursor-pointer text-left transition-all font-display text-sm md:text-base font-black min-h-[64px]
                    ${btnStyle}
                  `}
                >
                  <span className={`w-8 h-8 rounded-xl border-2 border-brand-dark-alt shrink-0 flex items-center justify-center font-display text-xs font-black
                    ${isSelected ? 'bg-brand-purple text-white' : completedAns && isCorrectTarget ? 'bg-brand-green text-brand-dark' : 'bg-brand-surface text-brand-dark-alt'}
                  `}>
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  
                  <span className="flex-1 min-w-0">{opt}</span>

                  {completedAns && isCorrectTarget && (
                    <span className="material-symbols-outlined fill text-brand-green text-2xl animate-pulse">
                      check_circle
                    </span>
                  )}
                  {completedAns && isSelected && !isCorrectTarget && (
                    <span className="material-symbols-outlined fill text-brand-red text-2xl">
                      cancel
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Rationale guide shown after responding */}
          {hasAnswered && (
            <div className="mt-8 pt-6 border-t-2 border-dashed border-brand-dark-alt/25 animate-float-medium">
              <div className="bg-brand-surface p-4 rounded-2xl border-2 border-brand-dark-alt mb-6 text-xs md:text-sm font-bold text-brand-dark-alt/90 leading-relaxed text-left flex gap-3 items-start">
                <span className="material-symbols-outlined text-brand-purple text-2xl shrink-0 mt-0.5">emoji_objects</span>
                <div>
                  <h4 className="font-display text-xs font-black uppercase text-brand-purple mb-0.5">Scientific Rationale:</h4>
                  <p>{question.explanation}</p>
                </div>
              </div>

              {/* Action row to continue */}
              <button
                id="btn-trivia-next"
                onClick={handleNext}
                className="w-full bg-brand-yellow hover:bg-brand-yellow-dark text-brand-dark font-display text-base font-black py-3.5 rounded-2xl border-4 border-brand-dark-alt shadow-[0_4px_0_0_#dec800] active:translate-y-1 active:shadow-[0_1px_0_0_#dec800] transition-all cursor-pointer flex items-center justify-center gap-2 uppercase"
              >
                {currentIdx < TRIVIA_QUESTIONS.length - 1 ? 'NEXT HYPOTHESIS' : 'LOOP BACK & START FRESH'}
                <span className="material-symbols-outlined fill text-xl">navigate_next</span>
              </button>
            </div>
          )}

        </div>

        {/* Streak bonus banner display */}
        {stats.triviaCorrectStreak >= 3 && (
          <div className="w-full bg-brand-yellow rounded-2xl border-4 border-brand-dark-alt p-3.5 mt-5 text-center shadow-[0_4px_0_0_#dec800] animate-bounce flex items-center justify-center gap-2.5">
            <span className="material-symbols-outlined fill text-brand-red text-2xl animate-pulse">local_fire_department</span>
            <span className="font-display text-xs md:text-sm font-black text-brand-red uppercase tracking-wider">
              {stats.triviaCorrectStreak}X STREAK MULTIPLIER ENERGISED! (+50% BONUS EXPLANATION POINTS)
            </span>
          </div>
        )}

      </main>

    </div>
  );
}
