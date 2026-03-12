export type ComponentType = 'battery' | 'wire' | 'bulb' | 'switch'

export interface CircuitComponent {
  id: string
  type: ComponentType
  position: { x: number; y: number }
  connected: string[]
  active: boolean
}

export interface CircuitState {
  components: CircuitComponent[]
  isClosed: boolean
  currentFlow: number
  switchClosed: boolean
}

function hasPath(
  components: CircuitComponent[],
  from: string,
  to: string,
  visited: Set<string> = new Set(),
): boolean {
  if (from === to) return true
  visited.add(from)
  const node = components.find((c) => c.id === from)
  if (!node) return false
  for (const neighborId of node.connected) {
    if (!visited.has(neighborId)) {
      if (hasPath(components, neighborId, to, visited)) return true
    }
  }
  return false
}

export function analyzeCircuit(state: CircuitState): CircuitState {
  const battery = state.components.find((c) => c.type === 'battery')

  if (!battery || battery.connected.length < 2) {
    return { ...state, isClosed: false, currentFlow: 0 }
  }

  const effectiveComponents = state.components.map((c) => {
    if (c.type === 'switch') {
      return { ...c, connected: state.switchClosed ? c.connected : [] }
    }
    return c
  })

  const [termA, termB] = battery.connected as [string, string]
  const isClosed = hasPath(effectiveComponents, termA, termB)
  const currentFlow = isClosed ? 1.0 : 0

  const updatedComponents = state.components.map((c) => ({
    ...c,
    active: isClosed,
  }))

  return { ...state, components: updatedComponents, isClosed, currentFlow }
}

export function createInitialCircuitState(): CircuitState {
  return {
    components: [],
    isClosed: false,
    currentFlow: 0,
    switchClosed: true,
  }
}

export function addComponent(
  state: CircuitState,
  type: ComponentType,
  position: { x: number; y: number },
): CircuitState {
  const id = `${type}-${Date.now()}`
  const newComp: CircuitComponent = {
    id,
    type,
    position,
    connected: [],
    active: false,
  }
  return analyzeCircuit({ ...state, components: [...state.components, newComp] })
}

export function toggleSwitch(state: CircuitState): CircuitState {
  return analyzeCircuit({ ...state, switchClosed: !state.switchClosed })
}

export function resetCircuit(): CircuitState {
  return createInitialCircuitState()
}
