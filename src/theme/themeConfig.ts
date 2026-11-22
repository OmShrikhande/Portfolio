/**
 * =======================================================================
 *  OM SHRIKHANDE PORTFOLIO — SINGLE-FILE MASTER THEME CONFIGURATION
 *  Edit this file to change colors, accents, and surfaces across the ENTIRE site!
 * =======================================================================
 */

export type ThemeMode = 'dark' | 'light'

export interface ThemeColors {
  name: string
  bg: string
  bgGradient: string
  surface: string
  surfaceElevated: string
  surfaceBorder: string
  surfaceHover: string
  textPrimary: string
  textSecondary: string
  textMuted: string
  accent: string
  accentHover: string
  accentGlow: string
  accentSubtle: string
  accentBorder: string
  charcoal: string
  codeBg: string
  // Silver Chrome styling attributes
  chrome: string
  chromeBorder: string
  chromeHighlight: string
  chromeText: string
}

export const THEME_CONFIG: Record<ThemeMode, ThemeColors> = {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // DARK THEME: Minimalist Monochrome + Silver Chrome + Charcoal Grey + Neon Red Accent
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  dark: {
    name: 'Monochrome, Silver Chrome & Neon Red',
    bg: '#08080a',
    bgGradient:
      'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255, 30, 56, 0.14) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 90% 80%, rgba(26, 26, 32, 0.5) 0%, transparent 50%)',
    surface: '#121216',
    surfaceElevated: '#17171d',
    surfaceBorder: 'rgba(226, 232, 240, 0.15)', // Silver chrome specular border
    surfaceHover: '#1a1a24',
    textPrimary: '#ffffff',
    textSecondary: '#c5c9d4', // Silvery platinum readable secondary
    textMuted: '#8a90a0',
    accent: '#ff1e38', // NEON RED
    accentHover: '#ff3d53',
    accentGlow: 'rgba(255, 30, 56, 0.35)',
    accentSubtle: 'rgba(255, 30, 56, 0.12)',
    accentBorder: 'rgba(255, 30, 56, 0.40)',
    charcoal: '#18181f',
    codeBg: '#0a0a0d',
    // Luxury Silver Chrome
    chrome: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 35%, #94a3b8 70%, #f1f5f9 100%)',
    chromeBorder: 'rgba(226, 232, 240, 0.28)',
    chromeHighlight: 'rgba(255, 255, 255, 0.45)',
    chromeText: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 35%, #94a3b8 70%, #ffffff 100%)',
  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // LIGHT THEME: Rich Darkened Sandstone & Deep Crimson Burgundy
  // Deep, warm muted stone background (darker & easy on the eyes)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  light: {
    name: 'Warm Ivory Sandstone & Deep Crimson Burgundy',
    bg: '#FFF0DC', // Warm Ivory Sandstone
    bgGradient:
      'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(121, 11, 19, 0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 90% 80%, rgba(255, 240, 220, 0.8) 0%, transparent 50%)',
    surface: '#fae8d4',
    surfaceElevated: '#f5dec6',
    surfaceBorder: 'rgba(121, 11, 19, 0.18)',
    surfaceHover: '#efd3b5',
    textPrimary: '#140305', // Deep obsidian black
    textSecondary: '#400b10', // Deep readable burgundy
    textMuted: '#790B13',
    accent: '#790B13', // DEEP CRIMSON BURGUNDY
    accentHover: '#96111b',
    accentGlow: 'rgba(121, 11, 19, 0.25)',
    accentSubtle: 'rgba(121, 11, 19, 0.10)',
    accentBorder: 'rgba(121, 11, 19, 0.35)',
    charcoal: '#ebd5bd',
    codeBg: '#f7e3cb',
    // Polished Burgundy Chrome
    chrome: 'linear-gradient(135deg, #790B13 0%, #96111b 50%, #4a050b 100%)',
    chromeBorder: 'rgba(121, 11, 19, 0.30)',
    chromeHighlight: 'rgba(255, 255, 255, 0.65)',
    chromeText: 'linear-gradient(135deg, #790B13 0%, #96111b 50%, #4a050b 100%)',
  },
}
