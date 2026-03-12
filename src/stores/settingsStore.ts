import { create } from 'zustand'
import type { AppSettings } from '@/types'

const STORAGE_KEY = 'learnme-settings'

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as AppSettings
  } catch {
    /* ignore */
  }
  return {
    language: navigator.language.split('-')[0] ?? 'en',
    highContrast: false,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    soundEnabled: true,
    lowQualityMode: false,
  }
}

function saveSettings(settings: AppSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    /* ignore */
  }
}

interface SettingsState extends AppSettings {
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...loadSettings(),
  updateSetting: (key, value) => {
    const next = { ...get(), [key]: value }
    saveSettings(next)
    set({ [key]: value })
  },
}))
