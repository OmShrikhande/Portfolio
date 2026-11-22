import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@theme/ThemeContext'

export default function ThemeToggle() {
  const { mode, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 border border-[var(--color-chrome-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)] text-[var(--color-text-primary)] shadow-[inset_0_1px_0_0_var(--color-chrome-highlight)] cursor-pointer"
      title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}
      aria-label="Toggle Theme"
    >
      <motion.div
        key={mode}
        initial={{ rotate: -90, scale: 0.8, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 90, scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="flex items-center gap-1.5"
      >
        {mode === 'dark' ? (
          <>
            <Moon size={14} className="text-[var(--color-accent)]" />
            <span className="text-xs font-mono font-semibold tracking-wide">Dark</span>
          </>
        ) : (
          <>
            <Sun size={14} className="text-[var(--color-accent)]" />
            <span className="text-xs font-mono font-semibold tracking-wide">Light</span>
          </>
        )}
      </motion.div>
    </button>
  )
}
