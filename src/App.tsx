/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import ChemistryLab from './components/ChemistryLab';
import PhysicsLab from './components/PhysicsLab';
import LauncherLab from './components/LauncherLab';
import TriviaStation from './components/TriviaStation';
import { LabScreen, UserStats } from './types';

const STORAGE_KEY = 'kinetic_lab_cadet_stats_v1';

const DEFAULT_STATS: UserStats = {
  score: 0,
  stars: 0,
  discoveredCompounds: [],
  completedCircuits: [],
  highestRocketAltitude: 0,
  triviaCorrectStreak: 0
};

export default function App() {
  const [screen, setScreen] = useState<LabScreen>('welcome');
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);

  // Load stats from localStorage at startup
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          setStats({
            ...DEFAULT_STATS,
            ...parsed
          });
        }
      }
    } catch (e) {
      console.warn('Failed to parse stored cadet data', e);
    }
  }, []);

  // Save statistics state updates to localStorage
  const handleUpdateStats = (updater: (prev: UserStats) => UserStats) => {
    setStats(prev => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save cadet stats', e);
      }
      return next;
    });
  };

  const handleResetGame = () => {
    setStats(DEFAULT_STATS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to clear cadet stats', e);
    }
  };

  // Render navigation screen
  return (
    <div className="min-h-screen w-full bg-brand-surface text-brand-dark overflow-x-hidden antialiased">
      {screen === 'welcome' && (
        <WelcomeScreen onStart={() => setScreen('dashboard')} />
      )}
      {screen === 'dashboard' && (
        <Dashboard 
          stats={stats} 
          onNavigate={setScreen} 
          onResetGame={handleResetGame} 
        />
      )}
      {screen === 'mixer' && (
        <ChemistryLab 
          stats={stats} 
          onUpdateStats={handleUpdateStats} 
          onBack={() => setScreen('dashboard')} 
        />
      )}
      {screen === 'circuit' && (
        <PhysicsLab 
          stats={stats} 
          onUpdateStats={handleUpdateStats} 
          onBack={() => setScreen('dashboard')} 
        />
      )}
      {screen === 'launcher' && (
        <LauncherLab 
          stats={stats} 
          onUpdateStats={handleUpdateStats} 
          onBack={() => setScreen('dashboard')} 
        />
      )}
      {screen === 'trivia' && (
        <TriviaStation 
          stats={stats} 
          onUpdateStats={handleUpdateStats} 
          onBack={() => setScreen('dashboard')} 
        />
      )}
    </div>
  );
}
