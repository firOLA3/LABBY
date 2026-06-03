/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ElementScience {
  id: string;
  name: string;
  symbol: string;
  category: 'gas' | 'metal' | 'nonmetal';
  color: string; // Tailwind bg color class
  textColor: string;
  borderColor: string;
  shadowColor: string;
  description: string;
  funFact: string;
}

export interface CompoundScience {
  name: string;
  formula: string;
  elementsNeeded: Record<string, number>; // Maps element id to count needed
  bgClass: string;
  liquidColor: string; // HEX or specific color class
  bubbleColor: string;
  effect: 'bubbling' | 'glowing' | 'steaming' | 'color_shift' | 'explosion';
  praise: string;
  description: string;
}

export interface TriviaQuestion {
  id: number;
  category: 'chemistry' | 'physics' | 'energy' | 'space';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export type LabScreen = 'welcome' | 'dashboard' | 'mixer' | 'circuit' | 'launcher' | 'trivia';

export interface UserStats {
  score: number;
  stars: number;
  discoveredCompounds: string[]; // names of found compounds
  completedCircuits: string[]; // circuit designs tried
  highestRocketAltitude: number; // meters
  triviaCorrectStreak: number;
}
