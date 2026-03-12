import { describe, it, expect } from 'vitest'
import {
  createInitialCircuitState,
  addComponent,
  toggleSwitch,
  resetCircuit,
  analyzeCircuit,
} from './CircuitModel'

describe('CircuitModel', () => {
  it('creates initial state with no components', () => {
    const state = createInitialCircuitState()
    expect(state.components).toHaveLength(0)
    expect(state.isClosed).toBe(false)
    expect(state.currentFlow).toBe(0)
    expect(state.switchClosed).toBe(true)
  })

  it('adds components correctly', () => {
    const state = createInitialCircuitState()
    const next = addComponent(state, 'battery', { x: 0, y: 0 })
    expect(next.components).toHaveLength(1)
    expect(next.components[0].type).toBe('battery')
  })

  it('toggles switch state', () => {
    const state = createInitialCircuitState()
    expect(state.switchClosed).toBe(true)
    const toggled = toggleSwitch(state)
    expect(toggled.switchClosed).toBe(false)
    const toggledBack = toggleSwitch(toggled)
    expect(toggledBack.switchClosed).toBe(true)
  })

  it('resets circuit', () => {
    let state = createInitialCircuitState()
    state = addComponent(state, 'battery', { x: 0, y: 0 })
    state = addComponent(state, 'bulb', { x: 2, y: 0 })
    const reset = resetCircuit()
    expect(reset.components).toHaveLength(0)
  })

  it('circuit is open without battery connections', () => {
    const state = createInitialCircuitState()
    const result = analyzeCircuit(state)
    expect(result.isClosed).toBe(false)
    expect(result.currentFlow).toBe(0)
  })

  it('can add multiple component types', () => {
    let state = createInitialCircuitState()
    state = addComponent(state, 'battery', { x: -2, y: 0 })
    state = addComponent(state, 'bulb', { x: 2, y: 0 })
    state = addComponent(state, 'wire', { x: 0, y: 1 })
    state = addComponent(state, 'switch', { x: 0, y: -1 })
    expect(state.components).toHaveLength(4)
    const types = state.components.map((c) => c.type)
    expect(types).toContain('battery')
    expect(types).toContain('bulb')
    expect(types).toContain('wire')
    expect(types).toContain('switch')
  })
})
