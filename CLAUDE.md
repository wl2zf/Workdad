# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**الفنية كالكوليتر** (Al-Faniya Calculiter) is an offline-first Progressive Web App for managing industrial oil and lubricant storage tanks. It allows users to:
- Create and manage multiple tank configurations with precise volume calculations
- Log filling, withdrawal, and transfer operations
- Calculate liquid volumes from dipstick (height) measurements
- Track tank contents by oil type and density
- Convert between units (liters, m³, gallons, barrels for volumes; cm, m, inches, feet for lengths)
- Calculate weights based on oil density
- Export operation history as CSV

The app is built for Android deployment via Capacitor and is fully Arabic-localized (RTL).

## Tech Stack

- **Framework**: React 19.2.6 with React DOM 19.2.6
- **Build Tool**: Vite 8.0.12 (configured with `base: './'` for Capacitor compatibility)
- **Styling**: Tailwind CSS 4.3.0 with @tailwindcss/vite plugin
- **Icons**: lucide-react 1.16.0
- **Mobile**: Capacitor 8.3.4 (Android support)
- **Linting**: ESLint 10.3.0 with React-specific plugins
- **No database**: All data persisted to browser localStorage

## Project Structure

```
src/
  main.jsx                    # React entry point
  App.jsx                     # Root component with navigation/routing logic
  index.css                   # Global styles (Tailwind import + custom scrollbar)
  App.css                     # Legacy stylesheet (mostly unused)
  
  pages/                      # 6 main application pages
    Dashboard.jsx             # Summary card + tank list overview
    SavedTanks.jsx            # Tank CRUD interface with add/edit form
    Calculator.jsx            # Tank volume calculator (full capacity or by dipstick height)
    TankDetail.jsx            # Single tank operations (fill/withdraw/transfer/dipstick)
    UnitConverter.jsx         # Convert between volume/length/weight units
    DensityCalc.jsx           # Oil database + weight/volume/density calculations
    History.jsx               # Operation log with filtering and CSV export
  
  components/                 # Reusable UI components
    BottomNav.jsx             # Fixed bottom navigation (6 tabs)
    TankCard.jsx              # Tank summary card with fill bar
    FillBar.jsx               # Horizontal progress bar (red/yellow/green by fill%)
    InputField.jsx            # Number input with label + optional unit suffix
    ResultPanel.jsx           # Display calculated results (volumes, fill%, weight)
  
  utils/
    calculations.js           # Core volume/weight math (no dependencies)
    oilDatabase.js            # 20 oil types + 5 categories with densities
    storage.js                # localStorage wrapper for tanks and operations
    tankManager.js            # Business logic (register tank, filling, withdrawal, transfer)
  
  assets/                     # (empty, for future use)

public/
  favicon.svg
  icons.svg
```

## Key Architecture Decisions

### State Management
- No Redux/Zustand: all state lives in React component `useState` hooks
- Single-file localStorage persistence: tanks in `faniya_tanks` key, operations in `faniya_operations` key
- Each operation record includes before/after volumes for audit trail
- Tank deletion cascades to all related operations

### Volume Calculations
All math is in `src/utils/calculations.js` and **uses centimeters as the internal length unit and liters as the volume unit**:
- **Vertical cylinder**: πr²h
- **Horizontal cylinder**: numerically accurate cross-section formula (not simplified)
- **Square**: side²h
- **Rectangular**: length × width × height
- **Irregular (custom)**: linear interpolation from user-supplied calibration table

The `calcHeightAtVolume()` function uses binary search (50 iterations) to invert the horizontal cylinder formula; this is the only iterative calculation in the codebase.

### Navigation Model
`App.jsx` uses a flat string-based page identifier pattern (`'dashboard'`, `'tanks'`, `'calculator'`, etc.) with selectedTankId for tank detail drill-down. No React Router—all routing is manual via state callbacks.

### Styling
- **Tailwind CSS 4**: imported via `@import "tailwindcss"` in `index.css`
- **Color palette**: dark slate theme (primary `#0f172a` background, `#1e293b` surfaces, `#3b82f6` accent)
- **Inline styles dominate**: most components use `style={{}}` props instead of Tailwind classes (legacy pattern from before full Tailwind setup)
- **No CSS modules**: styles are colocated in JSX
- **RTL**: `direction: rtl` on `<body>` in CSS; `dir="rtl"` on `<html>` in `index.html`

### Data Flow
1. User interacts with page component
2. Component calls business logic (e.g., `doFilling()`, `doTransfer()`) from `tankManager.js`
3. Business logic mutates tank state and appends operation record
4. `storage.js` persists to localStorage
5. Page rerenders via `useEffect` calling load functions

No global state or event emitters; each page fetches fresh data when mounted.

## Common Commands

```bash
# Development
npm run dev              # Start Vite dev server on http://localhost:5173

# Production
npm run build            # Build to dist/ (compiles React + Tailwind)
npm run preview          # Preview production build locally

# Code Quality
npm run lint             # Run ESLint on all .js/.jsx files

# Android Deployment
npm run build            # Build web first
npx cap sync android     # Sync dist/ to Capacitor Android project
npx cap open android     # Open Android Studio for building APK
# In Android Studio: Build → Build Bundle(s)/APK(s) → Build APK(s)
```

## Important Implementation Notes

### localStorage Keys
- `faniya_tanks`: JSON array of tank objects
- `faniya_operations`: JSON array of operation objects (newest first)

Tank objects include:
```js
{
  id: string,                    // generated on creation
  name: string,
  type: 'vertical_cylinder' | 'horizontal_cylinder' | 'square' | 'rectangular' | 'irregular',
  dimensions?: { radius, height, length, width, side },  // only for non-irregular
  calibrationTable?: [{ height, volume }],               // only for irregular
  totalVolume: number,           // computed at save time
  currentVolume: number,
  oilType?: string,              // user label
  density?: number,              // kg/L
  createdAt: ISO timestamp
}
```

Operation objects include:
```js
{
  id: string,
  timestamp: ISO timestamp,
  type: 'filling' | 'withdrawal' | 'transfer',
  tankId?: string,               // for filling/withdrawal
  tankName?: string,
  amount: number,                // liters
  volumeBefore: number,
  volumeAfter: number,
  fromTankId?: string,           // for transfer
  fromTankName?: string,
  toTankId?: string,
  toTankName?: string,
  note?: string
}
```

### Oil Database
`src/utils/oilDatabase.js` contains 20 hardcoded oils (hydraulic, engine, gear, industrial, grease, fuel). Densities are in kg/L. When user selects an oil during tank creation, the density is stored on the tank for later weight calculations.

### Capacitor Configuration
`capacitor.config.json` specifies:
- `webDir: "dist"` → points to Vite build output
- `allowMixedContent: true` → allows localStorage to work offline
- `androidScheme: "https"` → Capacitor bridge uses HTTPS protocol
- App ID: `com.alfaniya.calculiter`

The app is a single-page application with all routes handled in React; the Capacitor webview simply loads the built SPA.

### Dipstick (Height-to-Volume) Conversions
Both `Calculator` page and `TankDetail` support measuring liquid height (via a physical dipstick) and computing volume. For irregular tanks, this uses linear interpolation between calibration points. For regular geometries, the calculation uses the dimension units the user specified during tank registration.

### CSV Export
History page exports filtered operations as CSV with UTF-8 BOM for Excel compatibility. The export includes: date, operation type, tank names, amount, before/after volumes, note.

## Linting

ESLint config in `eslint.config.js` uses:
- `@eslint/js` recommended rules
- `eslint-plugin-react-hooks` (enforces hook rules)
- `eslint-plugin-react-refresh` (enforces Fast Refresh compatibility)

Run `npm run lint` to check. Currently no auto-fix or pre-commit hooks configured.

## Development Notes

- **No TypeScript**: JSDoc comments for critical math functions would be a good addition
- **No tests**: all QA is manual (run `npm run dev` and test in browser/Android)
- **Fast Refresh**: Vite's HMR works for React components; styling changes reflect immediately
- **Offline**: the built app works entirely offline except for the initial load; localStorage is the only persistence
- **Responsive**: optimized for mobile (RTL, large touch targets), tested visually on Android devices
- **Browser support**: modern browsers only (uses ES2020+, no polyfills)

## Adding New Tank Types or Calculations

If adding a new tank geometry:
1. Add the type constant to `TANK_TYPES` and label to `TANK_TYPE_LABELS` in `calculations.js`
2. Implement `calcTotalVolume()` and `calcVolumeAtHeight()` cases for the new type
3. Update the tank type selector UI in `SavedTanks.jsx` and `Calculator.jsx`
4. If invertible, implement the `calcHeightAtVolume()` case (for dipstick mode)

## Building for Android

The README.md includes full build instructions. Summary:
1. Ensure Node.js 18+ and Android Studio + Android SDK are installed
2. Run `npm install && npm run build`
3. Run `npx cap sync android` to copy dist/ into the Capacitor project
4. Open `npx cap open android` and build APK in Android Studio

The app requires no internet permissions and can be distributed as a standalone APK.
