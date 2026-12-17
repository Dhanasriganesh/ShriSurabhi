/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_SETTINGS } from '../data/brand'
import { saveSettings as persistSettings, watchSettings } from '../services/db'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)

  useEffect(() => watchSettings(setSettings), [])

  async function saveSettings(next) {
    const saved = await persistSettings(next)
    setSettings((current) => ({ ...current, ...saved }))
    return saved
  }

  return (
    <SettingsContext.Provider value={{ settings, saveSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
