export type SimulationId = 'build-an-atom' | 'circuit-builder' | 'states-of-matter' | 'wave-on-string'

export interface SimulationMeta {
  id: SimulationId
  titleKey: string
  descriptionKey: string
  categoryKey: string
  color: string
  icon: string
}

export interface AppSettings {
  language: string
  highContrast: boolean
  reducedMotion: boolean
  soundEnabled: boolean
  lowQualityMode: boolean
}

export type RenderMode = '3d' | 'ar'

export interface Vector3 {
  x: number
  y: number
  z: number
}

export interface ParticleType {
  type: 'proton' | 'neutron' | 'electron'
  id: string
  position: Vector3
}
