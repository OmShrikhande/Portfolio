import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'

interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'elevated' | 'inset'
  glow?: 'blue' | 'gold' | 'emerald' | 'accent' | 'none'
  interactive?: boolean
  cornerHover?: boolean
  waterDrop?: boolean
  children: React.ReactNode
  className?: string
}

export default function GlassCard({
  variant = 'default',
  glow = 'none',
  interactive = false,
  cornerHover = true,
  waterDrop = true,
  children,
  className = '',
  ...motionProps
}: GlassCardProps) {
  const variantStyles = {
    default:
      'bg-[var(--color-surface)] backdrop-blur-2xl border border-[var(--color-surface-border)] shadow-[inset_0_1px_1px_0_var(--color-chrome-highlight),0_12px_32px_rgba(0,0,0,0.35)]',
    elevated:
      'bg-[var(--color-surface-elevated)] backdrop-blur-3xl border border-[var(--color-chrome-border)] shadow-[inset_0_1.5px_1.5px_0_var(--color-chrome-highlight),inset_0_-1px_1px_0_rgba(0,0,0,0.15),0_20px_45px_rgba(0,0,0,0.45)]',
    inset:
      'bg-[var(--color-code-bg)] backdrop-blur-md border border-[var(--color-surface-border)] shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)]',
  }

  const glowStyles = {
    accent: 'hover:border-[var(--color-accent-border)] hover:shadow-[0_0_35px_var(--color-accent-glow)]',
    blue: 'hover:border-[var(--color-accent-border)] hover:shadow-[0_0_35px_var(--color-accent-glow)]',
    gold: 'hover:border-[var(--color-accent-border)] hover:shadow-[0_0_35px_var(--color-accent-glow)]',
    emerald: 'hover:border-emerald-500/40 hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]',
    none: 'hover:border-[var(--color-accent-border)]',
  }

  return (
    <motion.div
      whileHover={interactive ? { y: -3, scale: 1.01 } : undefined}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl relative transition-colors duration-300 text-[var(--color-text-primary)] ${variantStyles[variant]} ${
        interactive ? glowStyles[glow] : ''
      } ${cornerHover ? 'corner-border-card group' : ''} ${className}`}
      {...motionProps}
    >
      {/* iOS Water Drop Refraction Caustic Glow (Apple Liquid Glass Effect) */}
      {waterDrop && <div className="ios-water-drop-glow" aria-hidden="true" />}

      {cornerHover && (
        <div className="corner-border-trace" aria-hidden="true">
          <span className="corner-edge-tl" />
          <span className="corner-edge-br" />
        </div>
      )}
      {children}
    </motion.div>
  )
}
