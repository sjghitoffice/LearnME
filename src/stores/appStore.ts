import { create } from 'zustand'
import type { RenderMode, SimulationId } from '@/types'

interface AppState {
  activeSimulation: SimulationId | null
  renderMode: RenderMode
  arSupported: boolean
  isOnline: boolean
  setActiveSimulation: (id: SimulationId | null) => void
  setRenderMode: (mode: RenderMode) => void
  setArSupported: (supported: boolean) => void
  setIsOnline: (online: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  activeSimulation: null,
  renderMode: '3d',
  arSupported: false,
  isOnline: navigator.onLine,
  setActiveSimulation: (id) => set({ activeSimulation: id }),
  setRenderMode: (mode) => set({ renderMode: mode }),
  setArSupported: (supported) => set({ arSupported: supported }),
  setIsOnline: (online) => set({ isOnline: online }),
}))
