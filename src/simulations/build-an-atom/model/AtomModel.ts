export type ParticleKind = 'proton' | 'neutron' | 'electron'

export interface AtomState {
  protons: number
  neutrons: number
  electrons: number
}

export interface ElementInfo {
  name: string
  symbol: string
  atomicNumber: number
  massNumber: number
  charge: number
  isStable: boolean
}

const ELEMENT_NAMES: Record<number, string> = {
  0: 'unknown',
  1: 'hydrogen',
  2: 'helium',
  3: 'lithium',
  4: 'beryllium',
  5: 'boron',
  6: 'carbon',
  7: 'nitrogen',
  8: 'oxygen',
  9: 'fluorine',
  10: 'neon',
}

const ELEMENT_SYMBOLS: Record<number, string> = {
  0: '?',
  1: 'H',
  2: 'He',
  3: 'Li',
  4: 'Be',
  5: 'B',
  6: 'C',
  7: 'N',
  8: 'O',
  9: 'F',
  10: 'Ne',
}

const STABLE_NEUTRONS: Record<number, number[]> = {
  1: [0, 1],
  2: [1, 2],
  3: [3, 4],
  4: [5],
  5: [5, 6],
  6: [6, 7],
  7: [7, 8],
  8: [8, 9, 10],
  9: [10],
  10: [10, 11, 12],
}

export function getElementInfo(state: AtomState): ElementInfo {
  const { protons, neutrons, electrons } = state
  const name = ELEMENT_NAMES[protons] ?? 'unknown'
  const symbol = ELEMENT_SYMBOLS[protons] ?? '?'
  const massNumber = protons + neutrons
  const charge = protons - electrons
  const stableNeutrons = STABLE_NEUTRONS[protons]
  const isStable = protons > 0 && stableNeutrons
    ? stableNeutrons.includes(neutrons)
    : false

  return { name, symbol, atomicNumber: protons, massNumber, charge, isStable }
}

export function getElectronShells(electrons: number): number[] {
  const shells: number[] = []
  let remaining = electrons
  const capacity = [2, 8, 18]
  for (const cap of capacity) {
    if (remaining <= 0) break
    const inShell = Math.min(remaining, cap)
    shells.push(inShell)
    remaining -= inShell
  }
  return shells
}

export function createInitialAtomState(): AtomState {
  return { protons: 0, neutrons: 0, electrons: 0 }
}

export function addParticle(state: AtomState, kind: ParticleKind): AtomState {
  const limits = { proton: 10, neutron: 12, electron: 10 }
  const key = kind === 'proton' ? 'protons' : kind === 'neutron' ? 'neutrons' : 'electrons'
  const limit = limits[kind]
  if (state[key] >= limit) return state
  return { ...state, [key]: state[key] + 1 }
}

export function removeParticle(state: AtomState, kind: ParticleKind): AtomState {
  const key = kind === 'proton' ? 'protons' : kind === 'neutron' ? 'neutrons' : 'electrons'
  if (state[key] <= 0) return state
  return { ...state, [key]: state[key] - 1 }
}
