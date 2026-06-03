/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ElementScience, CompoundScience, TriviaQuestion } from './types';

export const ELEMENTS_LIST: ElementScience[] = [
  {
    id: 'H',
    name: 'Hydrogen',
    symbol: 'H',
    category: 'gas',
    color: 'bg-brand-blue',
    textColor: 'text-white',
    borderColor: 'border-brand-blue-dark',
    shadowColor: '#005faf',
    description: 'The lightest and most common element in the entire universe!',
    funFact: 'Stars like our Sun are made almost completely of burning hydrogen gas.'
  },
  {
    id: 'O',
    name: 'Oxygen',
    symbol: 'O',
    category: 'gas',
    color: 'bg-brand-coral',
    textColor: 'text-white',
    borderColor: 'border-brand-red-dark',
    shadowColor: '#410008',
    description: 'The super important gas that humans and animals breathe to run!',
    funFact: 'Water is 88.8% oxygen by weight, even though oxygen is normally a gas!'
  },
  {
    id: 'C',
    name: 'Carbon',
    symbol: 'C',
    category: 'nonmetal',
    color: 'bg-brand-dark',
    textColor: 'text-brand-surface',
    borderColor: 'border-zinc-900',
    shadowColor: '#111',
    description: 'The build-it-all element! Found in diamonds, pencils, and all living things.',
    funFact: 'You are made of about 18% carbon! All life on Earth is carbon-based.'
  },
  {
    id: 'Na',
    name: 'Sodium',
    symbol: 'Na',
    category: 'metal',
    color: 'bg-purple-500',
    textColor: 'text-white',
    borderColor: 'border-purple-800',
    shadowColor: '#5c1d91',
    description: 'An extremely soft metal that is reactive and can explode in water!',
    funFact: 'Pure sodium is so soft you can easily slice it with a butter knife!'
  },
  {
    id: 'Cl',
    name: 'Chlorine',
    symbol: 'Cl',
    category: 'gas',
    color: 'bg-brand-green',
    textColor: 'text-brand-dark',
    borderColor: 'border-emerald-800',
    shadowColor: '#0a5c24',
    description: 'A pungent greenish gas that is used to keep swimming pools clean.',
    funFact: 'Chlorine is incredibly toxic on its own, but we eat it daily with food as salt!'
  },
  {
    id: 'N',
    name: 'Nitrogen',
    symbol: 'N',
    category: 'gas',
    color: 'bg-cyan-400',
    textColor: 'text-brand-dark',
    borderColor: 'border-cyan-700',
    shadowColor: '#005c6d',
    description: 'A freezing cold gas when liquid, making up most of our atmosphere.',
    funFact: 'Liquid Nitrogen sits at -320°F (-196°C) and can freeze any object instantly!'
  }
];

export const COMPOUNDS_LIST: CompoundScience[] = [
  {
    name: 'Water',
    formula: 'H2O',
    elementsNeeded: { H: 2, O: 1 },
    bgClass: 'bg-cyan-100',
    liquidColor: '#00b4d8',
    bubbleColor: '#90e0ef',
    effect: 'bubbling',
    praise: 'Splendid Splash! 🌊',
    description: 'Two molecules of Hydrogen and one of Oxygen combined! The fuel of life and the king of refreshing drinks.'
  },
  {
    name: 'Table Salt',
    formula: 'NaCl',
    elementsNeeded: { Na: 1, Cl: 1 },
    bgClass: 'bg-orange-50',
    liquidColor: '#e3e3f3',
    bubbleColor: '#ffffff',
    effect: 'glowing',
    praise: 'Super Salty Shake! 🧂',
    description: 'Explosive metallic Sodium and toxic Chlorine gas bond to create delicious table salt. Talk about teamwork!'
  },
  {
    name: 'Carbon Dioxide',
    formula: 'CO2',
    elementsNeeded: { C: 1, O: 2 },
    bgClass: 'bg-rose-50',
    liquidColor: '#f07167',
    bubbleColor: '#fbc4ab',
    effect: 'steaming',
    praise: 'Fizzy Flare! 🫧',
    description: 'One Carbon and two Oxygen! This is the gas that makes soda fizzy and the one plants absorb to release Oxygen!'
  },
  {
    name: 'Methane Gas',
    formula: 'CH4',
    elementsNeeded: { C: 1, H: 4 },
    bgClass: 'bg-emerald-50',
    liquidColor: '#52b788',
    bubbleColor: '#b7e4c7',
    effect: 'explosion',
    praise: 'Mega Methane Boom! 💥',
    description: 'One Carbon and four Hydrogen atoms. Flammable natural gas often produced by cows digesting their grass!'
  },
  {
    name: 'Laughing Gas',
    formula: 'N2O',
    elementsNeeded: { N: 2, O: 1 },
    bgClass: 'bg-yellow-50',
    liquidColor: '#f7d050',
    bubbleColor: '#ffea00',
    effect: 'color_shift',
    praise: 'Giggle Gas Generator! 🤪',
    description: 'Two Nitrogen atoms paired with one Oxygen atom. Dentists use this nitrous oxide gas to make you laugh and forget pain!'
  },
  {
    name: 'Carbon Monoxide',
    formula: 'CO',
    elementsNeeded: { C: 1, O: 1 },
    bgClass: 'bg-zinc-100',
    liquidColor: '#a1a1aa',
    bubbleColor: '#d4d4d8',
    effect: 'steaming',
    praise: 'Sooty Smoke Signal! 🌫️',
    description: 'An unstable compound produced during incomplete burning. It is highly toxic, so we use alarms to detect it!'
  }
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    category: 'chemistry',
    question: 'What is the chemical formula for water?',
    options: ['CO2', 'H2O', 'NaCl', 'O2'],
    correctIndex: 1,
    explanation: 'Water is made of exactly two Hydrogen (H) atoms and one Oxygen (O) atom, forming H2O.',
    points: 100
  },
  {
    id: 2,
    category: 'physics',
    question: 'Why do apples fall down from trees instead of floating away?',
    options: ['Magnetic attraction', 'Wind pressure', 'Gravity pulling them', 'To find water'],
    correctIndex: 2,
    explanation: 'Gravity is the invisible force that pulls objects toward the center of the Earth.',
    points: 100
  },
  {
    id: 3,
    category: 'energy',
    question: 'Which of the following is a renewable resource of clean energy?',
    options: ['Coal fuel', 'Crude oil', 'Solar sunlight energy', 'Natural gas'],
    correctIndex: 2,
    explanation: 'Solar energy comes from sunlight, which never runs out, unlike oil, coal, and fossil fuels.',
    points: 150
  },
  {
    id: 4,
    category: 'space',
    question: 'Why is there no sound in outer space?',
    options: ['It is too cold', 'There is no air for sound waves to travel through', 'Astronauts wear thick helmets', 'Stars absorb all sounds'],
    correctIndex: 1,
    explanation: 'Sound needs medium like air, water, or solid metal to propagate. Space is empty vacuum, hence silent!',
    points: 150
  },
  {
    id: 5,
    category: 'chemistry',
    question: 'What makes up the atomic nucleus at the absolute center of an atom?',
    options: ['Only Electrons', 'Protons and Neutrons', 'Bubbles of lightning', 'Chemical compounds'],
    correctIndex: 1,
    explanation: 'An atomic nucleus is made of positively charged Protons and neutral Neutrons, with tiny Electrons orbiting around them.',
    points: 200
  },
  {
    id: 6,
    category: 'physics',
    question: 'Which of these is a great conductor that lets electricity flow easily?',
    options: ['Rubber boot', 'Glass table', 'Copper wire', 'Dry wood'],
    correctIndex: 2,
    explanation: 'Copper and other metals allow electrons to flow through them easily, making them excellent conductors of electrical energy.',
    points: 150
  },
  {
    id: 7,
    category: 'energy',
    question: 'When a roller coaster sits at the absolute top of a hill, what energy does it have?',
    options: ['Potential energy', 'Kinetic energy', 'Chemical energy', 'Nuclear energy'],
    correctIndex: 0,
    explanation: 'Potential energy is stored energy an object has due to its high position! Once it races down, it turns into Kinetic energy.',
    points: 200
  }
];

export const LAB_PUNS = [
  "Element-ary, my dear science explorer!",
  "Make like a proton and stay positive!",
  "Are you made of Copper and Tellurium? Because you are CuTe!",
  "We have great chemistry in this laboratory!",
  "Trust atoms? Never, they make up everything!",
  "You are doing some solid science work! Or is it liquid?",
  "This intelligence is off the periodic chart!",
  "That was an absolute blast of eureka logic!"
];
