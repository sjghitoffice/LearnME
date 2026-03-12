import { describe, it, expect } from 'vitest'
import {
  createInitialMatterState,
  createParticles,
  stepParticles,
} from './ParticleSystem'

describe('ParticleSystem', () => {
  it('creates initial state with correct defaults', () => {
    const state = createInitialMatterState()
    expect(state.temperature).toBe(20)
    expect(state.phase).toBe('liquid')
    expect(state.particles).toHaveLength(80)
  })

  it('creates particles with valid positions', () => {
    const particles = createParticles(10)
    expect(particles).toHaveLength(10)
    for (const p of particles) {
      expect(p.x).toBeGreaterThanOrEqual(-2.5)
      expect(p.x).toBeLessThanOrEqual(2.5)
      expect(typeof p.vx).toBe('number')
    }
  })

  it('transitions to solid below 0°C', () => {
    const state = { ...createInitialMatterState(), temperature: -20 }
    const next = stepParticles(state, 0.016)
    expect(next.phase).toBe('solid')
  })

  it('stays liquid between 0°C and 100°C', () => {
    const state = createInitialMatterState()
    const next = stepParticles(state, 0.016)
    expect(next.phase).toBe('liquid')
  })

  it('transitions to gas above 100°C', () => {
    const state = { ...createInitialMatterState(), temperature: 150 }
    const next = stepParticles(state, 0.016)
    expect(next.phase).toBe('gas')
  })

  it('advances particle positions each step', () => {
    const state = createInitialMatterState()
    const initialPositions = state.particles.map((p) => ({ x: p.x, y: p.y }))
    const next = stepParticles(state, 0.1)
    const changed = next.particles.some(
      (p, i) => p.x !== initialPositions[i].x || p.y !== initialPositions[i].y,
    )
    expect(changed).toBe(true)
  })

  it('keeps particles within bounds', () => {
    const state = { ...createInitialMatterState(), temperature: 200 }
    let current = state
    for (let i = 0; i < 100; i++) {
      current = stepParticles(current, 0.016)
    }
    for (const p of current.particles) {
      expect(Math.abs(p.x)).toBeLessThanOrEqual(5)
      expect(Math.abs(p.y)).toBeLessThanOrEqual(5)
    }
  })
})
