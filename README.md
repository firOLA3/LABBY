# Kinetic Lab

Kinetic Lab is an interactive science-themed React + TypeScript experience built with Vite. It combines chemistry, physics, projectile motion, and trivia into a playful learning game where players explore science missions, unlock compounds, earn stars, and track progress through a dashboard.

## What this project does

The app is structured as a multi-screen educational game:

- Welcome screen introduces the lab theme and starts the session.
- Dashboard acts as the hub for all missions.
- Chemistry Lab lets players combine elements to synthesize compounds.
- Physics Lab tests conductor vs. insulator materials in a circuit.
- Launcher Lab simulates projectile motion on different planets.
- Trivia Station quizzes players on science facts and rewards streaks.

The gameplay is powered by React state, local storage persistence, and animated UI components.

---

## Project overview

### Main app flow

- `src/App.tsx` manages the active lab screen and global player stats.
- `src/data.ts` stores the chemistry elements, compounds, questions, and fun science puns.
- `src/types.ts` defines the shared interfaces for gameplay data.
- `src/components/` contains the six interactive screens.
- `src/index.css` provides the Tailwind styles and custom animations.

### Core gameplay systems

1. Progress tracking
   - Player score, stars, discovered compounds, completed circuits, highest rocket altitude, and trivia streak are stored in `localStorage`.

2. Chemistry missions
   - Players add element atoms to a beaker and attempt to match formulas such as water, salt, methane, and carbon dioxide.

3. Physics experiments
   - Players test whether materials conduct electricity and power output devices.

4. Rocket motion simulation
   - Players tune launch angle, thrust, and gravity to maximize flight height.

5. Trivia quiz loop
   - Players answer science questions, earn points, and build streak multipliers.

---

## Installation

### Prerequisites

Make sure you have the following installed on your machine:

- Node.js 18 or newer
- npm 9 or newer

### Step 1: Install dependencies

From the project root, run:

```bash
npm install
```

This installs React, Vite, Tailwind, TypeScript, and all supporting packages used by the app.

### Step 2: Start the development server

```bash
npm run dev
```

The app will be available at the local Vite URL shown in the terminal (usually http://localhost:3000).

### Step 3: Build for production

```bash
npm run build
```

This creates a production-ready build in the `dist/` folder.

### Step 4: Check TypeScript compile status

```bash
npm run lint
```

This runs `tsc --noEmit` to verify that the project compiles without TypeScript errors.

---

## Folder structure

```text
src/
  App.tsx                # Main screen switcher and stat management
  data.ts                # Science content, compounds, trivia, and puns
  index.css              # Tailwind import and custom animations
  main.tsx               # React entry point
  types.ts               # Shared TypeScript models
  components/
    WelcomeScreen.tsx    # Opening hero screen
    Dashboard.tsx        # Mission hub and progress summary
    ChemistryLab.tsx     # Element mixing and compound synthesis
    PhysicsLab.tsx       # Circuit conductor/insulator simulator
    LauncherLab.tsx      # Rocket launch and gravity simulation
    TriviaStation.tsx    # Quiz station and streak system
```

---

## Page-by-page summary

### 1. Welcome screen
Location: `src/components/WelcomeScreen.tsx`

This is the opening experience. It introduces the tone of the project with a science mascot, animated background, and a prominent start button that moves the player into the main dashboard.

### 2. Dashboard
Location: `src/components/Dashboard.tsx`

This is the main mission hub. It displays:

- current XP and stars
- progress toward compound discovery
- circuit tests completed
- rocket altitude records
- mission cards for each laboratory activity
- a reset button to wipe saved progress

It acts as both a summary panel and a navigation center.

### 3. Chemistry Lab
Location: `src/components/ChemistryLab.tsx`

This is the compound synthesis mini-game.

Players can:

- select atoms from the element library
- add them to a beaker
- clear the mixture
- trigger a reaction
- unlock compounds when the correct formula is matched

The page rewards successful reactions with stars and updates the player's discovered compounds list.

### 4. Physics Lab
Location: `src/components/PhysicsLab.tsx`

This page teaches electrical conductivity.

Players:

- choose a material to test
- close the switch to power the circuit
- observe whether electricity flows through the material
- see how conductors and insulators behave in a practical circuit setting

It also gives science facts about conductivity and rewards successful circuit completions.

### 5. Launcher Lab
Location: `src/components/LauncherLab.tsx`

This screen simulates rocket launches under different gravity conditions.

Players can:

- change the launch angle
- adjust thrust power
- switch between Earth, Moon, and Jupiter gravity zones
- launch a rocket and watch its trajectory on a canvas animation

The page tracks altitude and updates the player's highest rocket height record.

### 6. Trivia Station
Location: `src/components/TriviaStation.tsx`

This is the quiz section of the app.

Players answer multiple-choice science questions and receive:

- instant correctness feedback
- explanations for each answer
- score and star rewards
- streak tracking that improves bonus potential

---

## Color details

The app uses a custom Tailwind color theme defined in `src/index.css` under `@theme`.

### Main palette

- `brand-yellow`: `#ffe600` — bright lab-highlight yellow used for calls to action and energetic accents.
- `brand-yellow-dark`: `#dec800` — deeper yellow for hover and shadowed UI elements.
- `brand-coral`: `#ff4757` — vivid coral used for playful warning and highlight states.
- `brand-red`: `#b9082c` — primary red accent used for buttons and danger/emphasis areas.
- `brand-red-dark`: `#410008` — dark red used for strong shadows and pressed button depth.
- `brand-blue`: `#1e90ff` — bright blue used for science and interactive surfaces.
- `brand-blue-dark`: `#005faf` — deep blue for darker sections and contrast accents.
- `brand-green`: `#2ed573` — success/positive green used for progress and good feedback.
- `brand-purple`: `#5352ed` — purple accent for mission chips and special highlight cards.
- `brand-dark`: `#1e1c10` — deep charcoal text and core dark UI base.
- `brand-dark-alt`: `#333123` — secondary dark tone used for borders, shadows, and contrast cards.
- `brand-surface`: `#fff9e9` — warm cream background used across content panels.
- `brand-surface-high`: `#eee8d4` — slightly darker cream used for secondary surfaces and panel interiors.

### How the colors are used

- `brand-yellow` and `brand-red` drive the energetic game-style buttons and hero CTAs.
- `brand-blue` and `brand-blue-dark` support the scientific and physics-themed sections.
- `brand-surface` and `brand-surface-high` keep the interface soft, readable, and lab-like.
- `brand-dark` and `brand-dark-alt` create the strong outlined, arcade-style borders and shadows.
- `brand-green`, `brand-purple`, and `brand-coral` provide status, reward, and highlight color variety.

### Extra visual styling

The same file also defines custom animation classes such as:

- `animate-float-slow`
- `animate-float-fast`
- `animate-float-medium`
- `animate-pulse-glow`

and a repeating `bg-pattern` background for the playful lab aesthetic.

---

## Dependencies

The project currently uses these main dependencies from `package.json`:

### Core app libraries

- `react` and `react-dom` — UI rendering and component logic
- `vite` — development server and production build tool
- `@vitejs/plugin-react` — React integration for Vite
- `typescript` — type safety and compile-time checks

### Styling and animation

- `tailwindcss` — utility-first CSS framework
- `@tailwindcss/vite` — Tailwind integration in Vite
- `autoprefixer` — CSS prefix handling
- `motion` — animation support used in the app experience

### Utility and runtime support

- `lucide-react` — icon support
- `express` — lightweight server support
- `dotenv` — environment variable handling
- `@google/genai` — AI-related integration support
- `tsx` — TypeScript execution support

### Development support

- `@types/node` — Node type definitions
- `@types/express` — Express type definitions
- `eslint` and related config — linting support for code quality

---

## Notes on the current implementation

- The player stats are persisted with `localStorage`, so progress survives refreshes.
- The design uses a bright, cartoon-style science theme with custom animations and gradients.
- The app is intentionally built as a gamified learning experience rather than a purely static informational site.
- Tailwind CSS is configured through Vite, which enables the custom theme colors and animated utility classes used throughout the project.

---

## Recommended next steps

If you want to extend the project further, good ideas include:

- adding more compounds and challenge levels
- introducing sound effects for reactions and launches
- adding a scoreboard or multiplayer mode
- connecting the trivia section to a real API or question database
- polishing the visual design with more animations and accessibility improvements

---

## Quick start summary

```bash
npm install
npm run dev
```

If you want to validate the project before sharing it, run:

```bash
npm run lint
npm run build
```
