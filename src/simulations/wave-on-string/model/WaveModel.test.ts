import { describe, it, expect } from 'vitest'
import {
  createInitialWaveState,
  stepWave,
} from './WaveModel'

describe('WaveModel', () => {
  it('creates initial state with correct defaults', () => {
    const state = createInitialWaveState()
    expect(state.nodeCount).toBe(100)
    expect(state.amplitude).toBe(1.0)
    expect(state.frequency).toBe(1.0)
    expect(state.tension).toBe(5.0)
    expect(state.damping).toBe(0.02)
    expect(state.endMode).toBe('fixed')
    expect(state.driveMode).toBe('oscillate')
    expect(state.isPlaying).toBe(true)
    expect(state.time).toBe(0)
  })

  it('all positions start at zero', () => {
    const state = createInitialWaveState()
    for (let i = 0; i < state.nodeCount; i++) {
      expect(state.positions[i]).toBe(0)
    }
  })

  it('steps wave when playing', () => {
    const state = createInitialWaveState()
    const next = stepWave(state, 0.016)
    expect(next.time).toBeGreaterThan(state.time)
    expect(next.positions[0]).not.toBe(0)
  })

  it('does not step wave when paused', () => {
    const state = { ...createInitialWaveState(), isPlaying: false }
    const next = stepWave(state, 0.016)
    expect(next.time).toBe(state.time)
  })

  it('respects fixed end boundary condition', () => {
    const state = createInitialWaveState()
    let current = state
    for (let i = 0; i < 50; i++) {
      current = stepWave(current, 0.016)
    }
    expect(current.positions[current.nodeCount - 1]).toBe(0)
  })

  it('clamps delta time to prevent instability', () => {
    const state = createInitialWaveState()
    const next = stepWave(state, 1.0)
    expect(next.time).toBeLessThanOrEqual(state.time + 0.05 + 0.001)
  })

  it('pulse mode generates temporary displacement', () => {
    const state = { ...createInitialWaveState(), driveMode: 'pulse' as const, time: 0 }
    const next = stepWave(state, 0.016)
    expect(next.positions[0]).not.toBe(0)
  })

  it('manual mode keeps first node at zero', () => {
    const state = { ...createInitialWaveState(), driveMode: 'manual' as const }
    const next = stepWave(state, 0.016)
    expect(next.positions[0]).toBe(0)
  })
})
