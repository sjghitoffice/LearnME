import { useMemo } from 'react'
import * as THREE from 'three'

interface NucleusProps {
  protons: number
  neutrons: number
  isStable: boolean
}

function packedPositions(count: number, radius: number): THREE.Vector3[] {
  const positions: THREE.Vector3[] = []
  if (count === 0) return positions
  if (count === 1) {
    positions.push(new THREE.Vector3(0, 0, 0))
    return positions
  }
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1)
    const r = radius * Math.cbrt(t === 0 ? 0 : t)
    const theta = phi * i
    positions.push(new THREE.Vector3(
      r * Math.cos(theta),
      r * (2 * t - 1) * 0.5,
      r * Math.sin(theta),
    ))
  }
  return positions
}

export function Nucleus({ protons, neutrons, isStable }: NucleusProps) {
  const total = protons + neutrons
  const glowColor = isStable ? '#6bcb77' : '#ef233c'

  const protonPositions = useMemo(() => packedPositions(protons, 0.8), [protons])
  const neutronPositions = useMemo(() => packedPositions(neutrons, 0.8), [neutrons])

  if (total === 0) return null

  return (
    <group>
      {protonPositions.map((pos, i) => (
        <mesh key={`p-${i}`} position={pos}>
          <sphereGeometry args={[0.22, 12, 8]} />
          <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.3} />
        </mesh>
      ))}
      {neutronPositions.map((pos, i) => (
        <mesh key={`n-${i}`} position={pos}>
          <sphereGeometry args={[0.22, 12, 8]} />
          <meshStandardMaterial color="#4ecdc4" emissive="#4ecdc4" emissiveIntensity={0.3} />
        </mesh>
      ))}
      <pointLight
        color={glowColor}
        intensity={total > 0 ? 2 : 0}
        distance={3}
        decay={2}
      />
    </group>
  )
}
