import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { getElectronShells } from '../model/AtomModel'

interface ElectronShellsProps {
  electrons: number
}

const SHELL_RADII = [1.6, 2.8, 4.0]

function ElectronShell({ shellIndex, count }: { shellIndex: number; count: number }) {
  const groupRef = useRef<Group>(null)
  const radius = SHELL_RADII[shellIndex]

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * (0.6 - shellIndex * 0.15)
      groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3 + shellIndex) * 0.4
    }
  })

  if (count === 0) return null

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.015, 6, 64]} />
        <meshStandardMaterial
          color="#ffe66d"
          emissive="#ffe66d"
          emissiveIntensity={0.2}
          transparent
          opacity={0.4}
        />
      </mesh>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              0,
              Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[0.12, 8, 6]} />
            <meshStandardMaterial
              color="#ffe66d"
              emissive="#ffe66d"
              emissiveIntensity={0.8}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export function ElectronShells({ electrons }: ElectronShellsProps) {
  const shells = getElectronShells(electrons)
  return (
    <group>
      {shells.map((count, i) => (
        <ElectronShell key={i} shellIndex={i} count={count} />
      ))}
    </group>
  )
}
