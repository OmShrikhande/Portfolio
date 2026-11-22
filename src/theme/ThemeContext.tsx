import React, { createContext, useContext, useState, useEffect } from 'react'
import { ThemeMode, THEME_CONFIG, ThemeColors } from './themeConfig'

interface ThemeContextType {
  mode: ThemeMode
  colors: ThemeColors
  setMode: (mode: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio_theme_mode') as ThemeMode | null
    if (saved === 'light' || saved === 'dark') return saved
    return 'dark' // default to minimalist monochrome & neon red
  })

  useEffect(() => {
    localStorage.setItem('portfolio_theme_mode', mode)
    const root = document.documentElement
    root.setAttribute('data-theme', mode)
    root.classList.toggle('dark', mode === 'dark')

    const colors = THEME_CONFIG[mode]
    root.style.setProperty('--color-bg', colors.bg)
    root.style.setProperty('--color-surface', colors.surface)
    root.style.setProperty('--color-surface-elevated', colors.surfaceElevated)
    root.style.setProperty('--color-surface-border', colors.surfaceBorder)
    root.style.setProperty('--color-surface-hover', colors.surfaceHover)
    root.style.setProperty('--color-text-primary', colors.textPrimary)
    root.style.setProperty('--color-text-secondary', colors.textSecondary)
    root.style.setProperty('--color-text-muted', colors.textMuted)
    root.style.setProperty('--color-accent', colors.accent)
    root.style.setProperty('--color-accent-hover', colors.accentHover)
    root.style.setProperty('--color-accent-glow', colors.accentGlow)
    root.style.setProperty('--color-accent-subtle', colors.accentSubtle)
    root.style.setProperty('--color-accent-border', colors.accentBorder)
    root.style.setProperty('--color-charcoal', colors.charcoal)
    root.style.setProperty('--color-code-bg', colors.codeBg)
    root.style.setProperty('--color-chrome', colors.chrome)
    root.style.setProperty('--color-chrome-border', colors.chromeBorder)
    root.style.setProperty('--color-chrome-highlight', colors.chromeHighlight)
    root.style.setProperty('--color-chrome-text', colors.chromeText)
  }, [mode])

  const setMode = (newMode: ThemeMode) => setModeState(newMode)
  const toggleTheme = () => setModeState((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider
      value={{
        mode,
        colors: THEME_CONFIG[mode],
        setMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
