export type EndMode = 'fixed' | 'loose' | 'none'
export type DriveMode = 'oscillate' | 'manual' | 'pulse'

export interface WaveState {
  positions: Float32Array
  velocities: Float32Array
  nodeCount: number
  amplitude: number
  frequency: number
  tension: number
  damping: number
  endMode: EndMode
  driveMode: DriveMode
  time: number
  isPlaying: boolean
}

const NODE_COUNT = 100

export function createInitialWaveState(): WaveState {
  return {
    positions: new Float32Array(NODE_COUNT),
    velocities: new Float32Array(NODE_COUNT),
    nodeCount: NODE_COUNT,
    amplitude: 1.0,
    frequency: 1.0,
    tension: 5.0,
    damping: 0.02,
    endMode: 'fixed',
    driveMode: 'oscillate',
    time: 0,
    isPlaying: true,
  }
}

export function stepWave(state: WaveState, dt: number): WaveState {
  if (!state.isPlaying) return state

  const clampedDt = Math.min(dt, 0.05)
  const { positions, velocities, nodeCount, tension, damping, amplitude, frequency, endMode, driveMode, time } = state

  const newPos = new Float32Array(positions)
  const newVel = new Float32Array(velocities)
  const newTime = time + clampedDt

  if (driveMode === 'oscillate') {
    newPos[0] = amplitude * Math.sin(2 * Math.PI * frequency * newTime)
  } else if (driveMode === 'pulse') {
    const pulseDuration = 0.5
    newPos[0] = newTime < pulseDuration
      ? amplitude * Math.sin(Math.PI * newTime / pulseDuration)
      : 0
  }

  const speed = Math.sqrt(tension) * 20
  const dtStep = clampedDt / 4

  for (let step = 0; step < 4; step++) {
    for (let i = 1; i < nodeCount - 1; i++) {
      const accel = speed * speed * (newPos[i - 1] - 2 * newPos[i] + newPos[i + 1])
      newVel[i] += (accel - damping * newVel[i]) * dtStep
    }
    for (let i = 1; i < nodeCount - 1; i++) {
      newPos[i] += newVel[i] * dtStep
    }
  }

  if (endMode === 'fixed') {
    newPos[nodeCount - 1] = 0
    newVel[nodeCount - 1] = 0
  } else if (endMode === 'loose') {
    newPos[nodeCount - 1] = newPos[nodeCount - 2]
    newVel[nodeCount - 1] = newVel[nodeCount - 2]
  }

  return { ...state, positions: newPos, velocities: newVel, time: newTime }
}
