import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { WaveState } from '../model/WaveModel'
import { stepWave } from '../model/WaveModel'

interface WaveStringProps {
  stateRef: React.MutableRefObject<WaveState>
}

const STRING_LENGTH = 8

export function WaveString({ stateRef }: WaveStringProps) {
  const lineRef = useRef<THREE.Line>(null)

  const positions = useMemo(() => {
    const count = stateRef.current.nodeCount
    return new Float32Array(count * 3)
  }, [stateRef])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [positions])

  useFrame((_state, delta) => {
    if (!lineRef.current) return

    stateRef.current = stepWave(stateRef.current, delta)
    const { positions: pos, nodeCount } = stateRef.current

    for (let i = 0; i < nodeCount; i++) {
      const x = (i / (nodeCount - 1)) * STRING_LENGTH - STRING_LENGTH / 2
      positions[i * 3] = x
      positions[i * 3 + 1] = pos[i]
      positions[i * 3 + 2] = 0
    }

    geometry.attributes.position.needsUpdate = true
    geometry.computeBoundingSphere()
  })

  return (
    <>
      <primitive object={new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: '#4ecdc4', linewidth: 2 }))} ref={lineRef} />
      <mesh position={[-STRING_LENGTH / 2, 0, 0]}>
        <sphereGeometry args={[0.15, 8, 6]} />
        <meshStandardMaterial color="#ffe66d" emissive="#ffe66d" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[STRING_LENGTH / 2, 0, 0]}>
        <sphereGeometry args={[0.12, 8, 6]} />
        <meshStandardMaterial color="#ff6b6b" />
      </mesh>
    </>
  )
}
