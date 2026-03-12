# LearnME - AR STEM Education App

An interactive AR STEM education Progressive Web App for students in low-accessibility settings, featuring interactive 3D models and optional AR mode.

## Features

- **4 Interactive Simulations**: Build an Atom, Circuit Builder, States of Matter, Wave on a String
- **AR Mode**: WebXR-based augmented reality with graceful 3D fallback
- **PWA**: Works offline, installable, low-bandwidth optimized
- **Accessibility**: ARIA live regions, keyboard navigation, reduced motion support, high contrast mode
- **i18n**: English and Spanish (easily extensible)
- **Performance**: Lazy-loaded simulations, Draco-ready asset pipeline, LOD-friendly architecture

## Simulations

### ⚛️ Build an Atom
Drag and drop protons, neutrons, and electrons to construct elements. Real-time element identification with stability feedback.

### ⚡ Circuit Builder
Build electrical circuits with batteries, bulbs, wires, and switches. Current flow visualization.

### 🔥 States of Matter
Particle simulation showing solid, liquid, and gas phases driven by a temperature slider.

### 〜 Wave on a String
1D wave equation solver with amplitude, frequency, tension, and damping controls.

## Tech Stack

- **React 19 + TypeScript** - UI framework
- **Vite 7** - Build tool with PWA plugin
- **Three.js + React Three Fiber** - 3D rendering
- **@react-three/xr** - WebXR integration
- **Zustand** - State management
- **i18next** - Internationalization
- **Vitest** - Unit testing
- **Workbox** - Service worker / offline support

## Getting Started

```bash
npm install
npm run dev
```

## Testing

```bash
npm test
npm run test:coverage
```

## Building

```bash
npm run build
npm run preview
```

## Architecture

```
src/
├── components/          # Shared UI components
│   ├── ui/             # Button, Slider, Badge
│   ├── layout/         # AppShell, SimulationContainer
│   ├── accessibility/  # ARIALive
│   └── AR/             # ARToggle
├── simulations/        # Lazy-loaded simulation modules
│   ├── build-an-atom/
│   ├── circuit-builder/
│   ├── states-of-matter/
│   └── wave-on-string/
├── engine/             # WebXR session management
│   └── xr/
├── stores/             # Zustand state (app, settings)
├── i18n/               # Translations (en, es)
├── pages/              # Route components
└── types/              # Shared TypeScript types
```

## Low-Bandwidth Strategy

- Code splitting: each simulation is a separate async chunk
- Primitive geometry only (no external 3D assets)
- Service worker precaches all static assets
- Stale-while-revalidate for simulation modules
- Canvas DPR capped at 1.5 for performance
