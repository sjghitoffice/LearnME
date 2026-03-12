import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { MatterState } from '../model/ParticleSystem'
import { stepParticles } from '../model/ParticleSystem'

interface ParticleFieldProps {
  stateRef: React.MutableRefObject<MatterState>
  isPlaying: boolean
}

const PARTICLE_COUNT = 80

function speedToColor(speed: number): [number, number, number] {
  const r = speed
  const b = 1 - speed
  return [r, 0.2, b]
}

export function ParticleField({ stateRef, isPlaying }: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const colorArray = useMemo(() => new Float32Array(PARTICLE_COUNT * 3), [])

  useFrame((_state, delta) => {
    if (!meshRef.current) return

    if (isPlaying) {
      stateRef.current = stepParticles(stateRef.current, Math.min(delta, 0.05))
    }

    const { particles } = stateRef.current
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      dummy.position.set(p.x, p.y, 0)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)

      const [r, g, b] = speedToColor(p.speed)
      colorArray[i * 3] = r
      colorArray[i * 3 + 1] = g
      colorArray[i * 3 + 2] = b
    }

    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true
    }
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[0.12, 8, 6]} />
      <meshStandardMaterial vertexColors emissiveIntensity={0.3} />
    </instancedMesh>
  )
}
