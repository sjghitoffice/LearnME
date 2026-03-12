import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'
import type { CircuitState } from '../model/CircuitModel'

interface CircuitSceneProps {
  state: CircuitState
}

function Battery({ active }: { active: boolean }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.4, 1.2, 0.4]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.2, 12]} />
        <meshStandardMaterial color={active ? '#6bcb77' : '#888'} emissive={active ? '#6bcb77' : '#000'} emissiveIntensity={active ? 0.5 : 0} />
      </mesh>
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.2, 12]} />
        <meshStandardMaterial color="#ef233c" />
      </mesh>
    </group>
  )
}

function Bulb({ active }: { active: boolean }) {
  const meshRef = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (meshRef.current && active) {
      const mat = meshRef.current.material as unknown as { emissiveIntensity: number }
      mat.emissiveIntensity = 0.6 + Math.sin(clock.getElapsedTime() * 4) * 0.1
    }
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.4, 16, 12]} />
        <meshStandardMaterial
          color={active ? '#ffe66d' : '#888'}
          emissive={active ? '#ffe66d' : '#000'}
          emissiveIntensity={active ? 0.6 : 0}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 8]} />
        <meshStandardMaterial color="#888" />
      </mesh>
      {active && (
        <pointLight color="#ffe66d" intensity={3} distance={5} decay={2} />
      )}
    </group>
  )
}

function SwitchComp({ closed, active }: { closed: boolean; active: boolean }) {
  return (
    <group>
      <mesh position={[-0.3, 0, 0]}>
        <sphereGeometry args={[0.12, 8, 6]} />
        <meshStandardMaterial color={active ? '#6bcb77' : '#888'} />
      </mesh>
      <mesh position={[0.3, 0, 0]}>
        <sphereGeometry args={[0.12, 8, 6]} />
        <meshStandardMaterial color={active ? '#6bcb77' : '#888'} />
      </mesh>
      <mesh
        position={[0, closed ? 0 : 0.15, 0]}
        rotation={[0, 0, closed ? 0 : Math.PI / 4]}
      >
        <boxGeometry args={[0.6, 0.06, 0.06]} />
        <meshStandardMaterial color={closed && active ? '#ffe66d' : '#aaa'} />
      </mesh>
    </group>
  )
}

export function CircuitScene({ state }: CircuitSceneProps) {
  const hasBattery = state.components.some((c) => c.type === 'battery')
  const hasBulb = state.components.some((c) => c.type === 'bulb')
  const hasSwitch = state.components.some((c) => c.type === 'switch')

  if (!hasBattery && !hasBulb && !hasSwitch) {
    return null
  }

  return (
    <group>
      {hasBattery && (
        <group position={[-2, 0, 0]}>
          <Battery active={state.isClosed} />
        </group>
      )}
      {hasSwitch && (
        <group position={[0, 1.5, 0]}>
          <SwitchComp closed={state.switchClosed} active={state.isClosed} />
        </group>
      )}
      {hasBulb && (
        <group position={[2, 0, 0]}>
          <Bulb active={state.isClosed} />
        </group>
      )}
      {hasBattery && hasBulb && (
        <>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[4, 0.06, 0.06]} />
            <meshStandardMaterial
              color={state.isClosed ? '#6bcb77' : '#555'}
              emissive={state.isClosed ? '#6bcb77' : '#000'}
              emissiveIntensity={state.isClosed ? 0.5 : 0}
            />
          </mesh>
          <mesh position={[0, -1.2, 0]}>
            <boxGeometry args={[4, 0.06, 0.06]} />
            <meshStandardMaterial
              color={state.isClosed ? '#ff6b6b' : '#555'}
              emissive={state.isClosed ? '#ff6b6b' : '#000'}
              emissiveIntensity={state.isClosed ? 0.5 : 0}
            />
          </mesh>
          <mesh position={[-2, 0, 0]}>
            <boxGeometry args={[0.06, 2.4, 0.06]} />
            <meshStandardMaterial color="#555" />
          </mesh>
          <mesh position={[2, 0, 0]}>
            <boxGeometry args={[0.06, 2.4, 0.06]} />
            <meshStandardMaterial color="#555" />
          </mesh>
        </>
      )}
    </group>
  )
}
