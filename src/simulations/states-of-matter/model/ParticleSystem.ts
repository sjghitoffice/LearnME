export type PhaseState = 'solid' | 'liquid' | 'gas'

export interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  speed: number
}

export interface MatterState {
  particles: Particle[]
  temperature: number
  phase: PhaseState
}

function getPhase(temp: number): PhaseState {
  if (temp < 0) return 'solid'
  if (temp < 100) return 'liquid'
  return 'gas'
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

export function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 4,
    y: (Math.random() - 0.5) * 3,
    vx: (Math.random() - 0.5) * 0.02,
    vy: (Math.random() - 0.5) * 0.02,
    speed: Math.random(),
  }))
}

export function createInitialMatterState(): MatterState {
  return {
    particles: createParticles(80),
    temperature: 20,
    phase: 'liquid',
  }
}

export function stepParticles(state: MatterState, dt: number): MatterState {
  const phase = getPhase(state.temperature)
  const t = Math.min(Math.max(state.temperature, -50), 200)
  const normalizedTemp = (t + 50) / 250

  const maxSpeed =
    phase === 'solid' ? 0.005 :
    phase === 'liquid' ? lerp(0.01, 0.05, normalizedTemp) :
    lerp(0.05, 0.15, normalizedTemp)

  const bound = phase === 'solid' ? 0.3 : phase === 'liquid' ? 2.5 : 4.0

  const particles = state.particles.map((p) => {
    let { x, y, vx, vy } = p

    if (phase === 'solid') {
      const targetX = ((p.id % 9) - 4) * 0.45
      const targetY = (Math.floor(p.id / 9) - 4) * 0.45
      vx = lerp(vx, (targetX - x) * 0.1, 0.1) + (Math.random() - 0.5) * 0.002
      vy = lerp(vy, (targetY - y) * 0.1, 0.1) + (Math.random() - 0.5) * 0.002
    } else {
      vx += (Math.random() - 0.5) * maxSpeed * 0.3
      vy += (Math.random() - 0.5) * maxSpeed * 0.3
    }

    const speed = Math.sqrt(vx * vx + vy * vy)
    if (speed > maxSpeed) {
      vx = (vx / speed) * maxSpeed
      vy = (vy / speed) * maxSpeed
    }

    x += vx * dt * 60
    y += vy * dt * 60

    if (Math.abs(x) > bound) { x = Math.sign(x) * bound; vx = -vx * 0.8 }
    if (Math.abs(y) > bound * 0.75) { y = Math.sign(y) * bound * 0.75; vy = -vy * 0.8 }

    return { ...p, x, y, vx, vy, speed: Math.min(speed / maxSpeed, 1) }
  })

  return { ...state, particles, phase }
}
