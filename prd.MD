# Product Requirements Document (PRD)
**Product Name:** Sudoku PWA  
**Platform:** Progressive Web App (Mobile-first, Desktop compatible)  
**Tech Stack:** Next.js, Tailwind CSS, Google Sans (Google Fonts)  

---

## 1. Product Overview
A modern, minimalist Sudoku Progressive Web App (PWA) designed primarily for mobile usage. The app features multiple difficulty levels, customizable rule sets (mistake limits), progress tracking with motivational copy, and a satisfying micro-interaction upon game completion. It is built to be installable directly to a user's device via browser PWA prompts.

## 2. Objectives
* Deliver a seamless, native-like Sudoku experience on mobile devices via a web browser.
* Provide engaging user feedback through progress milestones and celebratory micro-interactions.
* Give users flexibility in how they play (casual vs. strict mistake rules).
* Maintain a clean, warm aesthetic utilizing a specific monochromatic primary color palette and Google Sans font.

---

## 3. Tech Stack & Styling Configuration

### 3.1 Core Technologies
* **Framework:** Next.js (App Router recommended for optimal PWA setup)
* **Styling:** Tailwind CSS
* **Typography:** Google Sans (imported via Google Fonts/`next/font`)
* **PWA:** `next-pwa` (or standard manifest.json + service worker implementation)
* **Animations:** Framer Motion or standard CSS keyframes (for the party popper micro-interaction)

### 3.2 Design System & Tailwind Configuration
The app uses a warm, earthy monochromatic primary palette.

**Tailwind Config (`tailwind.config.ts`):**
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Google Sans"', 'sans-serif'], // Define Google Sans
      },
      colors: {
        primary: {
          50: '#f7f5f2',
          100: '#f5f1ed',
          200: '#f1ebe4',
          300: '#ece5db',
          400: '#e8ded2',
          500: '#e4d8c9',
          600: '#b0a69a',
          700: '#7f776d',
          800: '#514b43',
          900: '#27231e',
          950: '#14110d',
        }
      }
    },
  },
  plugins: [],
}
export default config

4. Core Features & Requirements
4.1 Progressive Web App (PWA) Capabilities
Installability: Must include a valid manifest.json so users are prompted to "Add to Home Screen" on iOS and Android.

Offline Support: Basic service worker to cache the UI shell and allow offline play.

Responsive UI: Mobile-first design, optimized for touch targets (Numpad for inputs).

4.2 Game Mechanics & Modes
Difficulty Levels (5+ Levels):

Beginner, Easy, Medium, Hard, Expert, Master.

Logic: Pre-filled numbers decrease as difficulty increases.

Mistake Rule Toggle (Pre-game Settings):

Option A (Strict Mode): 3 mistakes allowed. If the user makes 3 incorrect inputs, trigger a "Game Over" state.

Option B (Zen/Casual Mode): No mistake limit. Users can make endless errors without failing the puzzle.

Input System:

Tap a cell to select it.

Use an on-screen Numpad (1-9) to input numbers.

Include an "Eraser" or "Clear" button to remove inputs.

4.3 Timer System
Display: MM:SS format prominently displayed above or below the board.

Controls:

Starts automatically when the first move is made or when the level loads.

Pause Button: Pauses the timer and hides the board (to prevent cheating while paused).

Resume Button: Unhides the board and continues the timer.

4.4 User Feedback & Progression
Milestone Copys (Progress Tracking):

Track the percentage of correctly filled empty cells.

Show temporary toast notifications or UI text at specific milestones:

25%: "Great start! Keep it up."

50%: "Halfway there! You're doing great."

75%: "Almost done! The end is in sight."

90%: "Just a few more blocks left!"

Error Indication:

If a wrong number is placed (conflicts with row/column/grid or master solution), highlight the cell in a distinct color (e.g., a muted red, distinct from the primary palette) and deduct a "life" if Strict Mode is active.

4.5 Win State & Micro-interactions
Validation: When all 81 cells are correctly filled, immediately stop the timer.

Party Popper Micro-interaction: Trigger a burst of confetti (e.g., using react-confetti or a custom CSS/Lottie animation) originating from the center or bottom of the screen.

Success Modal: Display the final time, difficulty level, and a "Play Again" button.

5. User Flows
Flow 1: Starting a Game
User opens PWA.

Splash screen/Home screen displays options.

User selects "New Game".

User selects Difficulty (1 of 5+).

User toggles "Mistake Limit" (On: 3 mistakes / Off: No limit).

User clicks "Start". Board generates and UI loads.

Flow 2: Gameplay Loop
User taps an empty cell.

User taps a number on the digital keypad.

System checks validity.

If correct: Number stays, progress is recalculated. If a milestone (e.g., 50%) is hit, show toast.

If wrong: Cell flashes, mistake counter increments (if applicable).

If mistake counter hits 3 (in Strict Mode), show Game Over modal.

Flow 3: Pausing
User clicks Pause icon.

Timer stops.

Sudoku grid is replaced by a "Paused" overlay to obscure the numbers.

User clicks "Resume", overlay disappears, timer continues.

6. Out of Scope (For MVP)
User accounts and cloud saving.

Global Leaderboards.

"Notes/Pencil" mode (allowing multiple tiny numbers in one cell for drafting) — Note: Can be added later if desired, but excluded to keep initial scope simple.

7. Future Enhancements
Dark Mode utilizing the 900/950 primary colors for backgrounds.

Daily Challenges.

Detailed statistics (average completion time per level, win rate).
