import { describe, it, expect } from 'vitest'
import {
  createInitialAtomState,
  addParticle,
  removeParticle,
  getElementInfo,
  getElectronShells,
} from './AtomModel'

describe('AtomModel', () => {
  it('creates initial state with zero particles', () => {
    const state = createInitialAtomState()
    expect(state.protons).toBe(0)
    expect(state.neutrons).toBe(0)
    expect(state.electrons).toBe(0)
  })

  it('adds proton correctly', () => {
    const state = createInitialAtomState()
    const next = addParticle(state, 'proton')
    expect(next.protons).toBe(1)
    expect(next.neutrons).toBe(0)
  })

  it('adds neutron correctly', () => {
    const state = createInitialAtomState()
    const next = addParticle(state, 'neutron')
    expect(next.neutrons).toBe(1)
  })

  it('adds electron correctly', () => {
    const state = createInitialAtomState()
    const next = addParticle(state, 'electron')
    expect(next.electrons).toBe(1)
  })

  it('does not add particle below minimum', () => {
    const state = createInitialAtomState()
    const next = removeParticle(state, 'proton')
    expect(next.protons).toBe(0)
  })

  it('does not add proton above maximum (10)', () => {
    let state = createInitialAtomState()
    for (let i = 0; i < 15; i++) {
      state = addParticle(state, 'proton')
    }
    expect(state.protons).toBe(10)
  })

  it('identifies hydrogen correctly', () => {
    const state = { protons: 1, neutrons: 0, electrons: 1 }
    const info = getElementInfo(state)
    expect(info.name).toBe('hydrogen')
    expect(info.symbol).toBe('H')
    expect(info.charge).toBe(0)
    expect(info.isStable).toBe(true)
  })

  it('identifies carbon correctly', () => {
    const state = { protons: 6, neutrons: 6, electrons: 6 }
    const info = getElementInfo(state)
    expect(info.name).toBe('carbon')
    expect(info.symbol).toBe('C')
    expect(info.massNumber).toBe(12)
    expect(info.isStable).toBe(true)
  })

  it('detects unstable isotopes', () => {
    const state = { protons: 1, neutrons: 3, electrons: 1 }
    const info = getElementInfo(state)
    expect(info.isStable).toBe(false)
  })

  it('calculates positive charge (cation)', () => {
    const state = { protons: 6, neutrons: 6, electrons: 4 }
    const info = getElementInfo(state)
    expect(info.charge).toBe(2)
  })

  it('calculates negative charge (anion)', () => {
    const state = { protons: 8, neutrons: 8, electrons: 10 }
    const info = getElementInfo(state)
    expect(info.charge).toBe(-2)
  })

  it('distributes electrons into shells correctly', () => {
    expect(getElectronShells(1)).toEqual([1])
    expect(getElectronShells(2)).toEqual([2])
    expect(getElectronShells(3)).toEqual([2, 1])
    expect(getElectronShells(10)).toEqual([2, 8])
  })
})
