import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Terminal } from 'lucide-react'
import HeroSystemConsole from './HeroSystemConsole'
import { useTheme } from '@theme/ThemeContext'

export default function HeroExecutiveShowcase() {
  const [view, setView] = useState<'portrait' | 'console'>('portrait')
  const { colors } = useTheme()

  const badges = [
    {
      id: 'pull-shark',
      title: 'Pull Shark x2',
      subtitle: '2x Merged Pull Requests',
      img: '/images/badges/pull-shark-default.png',
      multiplier: 'x2',
      position: 'left-2 sm:left-4 md:left-6 top-[22%] sm:top-[24%]',
      floatConfig: {
        y: [0, -9, 0],
        rotate: [-3, 2, -3],
        duration: 4.8,
        delay: 0,
      },
    },
    {
      id: 'quickdraw',
      title: 'Quickdraw',
      subtitle: 'Sub-minute Issue/PR Close',
      img: '/images/badges/quickdraw-default.png',
      position: 'right-3 sm:right-6 md:right-8 top-[14%] sm:top-[16%]',
      floatConfig: {
        y: [0, 9, 0],
        rotate: [3, -2, 3],
        duration: 5.4,
        delay: 0.6,
      },
    },
    {
      id: 'yolo',
      title: 'YOLO',
      subtitle: 'Autonomous PR Deployment',
      img: '/images/badges/yolo-default.png',
      position: 'right-1 sm:right-3 md:right-5 top-[52%] sm:top-[54%]',
      floatConfig: {
        y: [0, -8, 0],
        rotate: [-2, 3, -2],
        duration: 4.5,
        delay: 1.2,
      },
    },
  ]

  return (
    <div className="w-full max-w-xl mx-auto relative flex flex-col items-center">
      {/* View Switcher Pill Bar in Liquid Glass */}
      <div className="liquid-glass-pill flex items-center gap-1 p-1 rounded-2xl mb-4 z-20">
        <button
          onClick={() => setView('portrait')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
            view === 'portrait'
              ? 'bg-[var(--color-accent)] text-white shadow-[0_0_12px_var(--color-accent-glow)]'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          <User size={13} />
          <span>Architect Portrait</span>
        </button>

        <button
          onClick={() => setView('console')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
            view === 'console'
              ? 'bg-[var(--color-accent)] text-white shadow-[0_0_12px_var(--color-accent-glow)]'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          <Terminal size={13} />
          <span>System Console</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === 'portrait' ? (
          <motion.div
            key="portrait-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="w-full relative flex flex-col items-center justify-end min-h-[460px] sm:min-h-[520px] md:min-h-[560px]"
          >
            {/* Free-Standing Portrait with Burgundy Organic Pebble Backdrop & Floating Badges */}
            <div className="relative flex items-end justify-center w-full h-[460px] sm:h-[520px] md:h-[560px]">
              {/* Organic Burgundy Pebble Shape directly behind Om's portrait */}
              <motion.div
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: [0, -6, 0],
                }}
                transition={{
                  scale: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.6 },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute bottom-6 sm:bottom-8 md:bottom-10 w-[300px] sm:w-[370px] md:w-[430px] aspect-square pointer-events-none z-0"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 500 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full filter drop-shadow-[0_20px_45px_rgba(121,11,19,0.50)]"
                >
                  <defs>
                    <linearGradient id="heroBurgundyGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#9a131f" />
                      <stop offset="50%" stopColor="#790B13" />
                      <stop offset="100%" stopColor="#45050b" />
                    </linearGradient>

                    <radialGradient id="heroBurgundySheen" cx="35%" cy="28%" r="65%">
                      <stop offset="0%" stopColor="#ff4d61" stopOpacity="0.35" />
                      <stop offset="55%" stopColor="#790B13" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Organic Pebble Path */}
                  <path
                    d="M 475.0,253.64 C 476.48,273.46 477.6,294.23 474.74,314.34 C 471.88,334.45 466.71,355.88 457.81,374.32 C 448.91,392.76 435.81,410.62 421.36,424.95 C 406.91,439.28 389.16,451.97 371.12,460.3 C 353.08,468.63 332.33,472.47 313.11,474.92 C 293.89,477.37 274.64,476.02 255.81,475.0 C 236.98,473.98 218.38,472.92 200.11,468.77 C 181.85,464.62 163.86,458.07 146.22,450.07 C 128.58,442.07 110.27,433.05 94.3,420.77 C 78.33,408.48 61.94,393.55 50.39,376.36 C 38.84,359.17 29.2,338.09 25.0,317.64 C 20.8,297.19 22.8,274.31 25.2,253.64 C 27.6,232.97 32.63,212.54 39.43,193.64 C 46.23,174.74 55.6,156.8 65.99,140.23 C 76.38,123.66 88.45,108.19 101.75,94.22 C 115.05,80.25 129.82,67.39 145.78,56.42 C 161.74,45.45 179.15,33.64 197.49,28.4 C 215.83,23.16 236.24,25.51 255.81,25.0 C 275.38,24.49 294.94,23.05 314.93,25.33 C 334.92,27.61 358.51,28.66 375.73,38.7 C 392.95,48.74 406.29,68.81 418.26,85.54 C 430.23,102.27 439.61,120.78 447.54,139.09 C 455.47,157.4 461.25,176.31 465.83,195.4 C 470.41,214.49 473.52,233.82 475.0,253.64"
                    fill="url(#heroBurgundyGrad)"
                    stroke="rgba(255, 180, 190, 0.22)"
                    strokeWidth="1.5"
                  />

                  {/* Top-Left Specular Ambient Sheen */}
                  <path
                    d="M 475.0,253.64 C 476.48,273.46 477.6,294.23 474.74,314.34 C 471.88,334.45 466.71,355.88 457.81,374.32 C 448.91,392.76 435.81,410.62 421.36,424.95 C 406.91,439.28 389.16,451.97 371.12,460.3 C 353.08,468.63 332.33,472.47 313.11,474.92 C 293.89,477.37 274.64,476.02 255.81,475.0 C 236.98,473.98 218.38,472.92 200.11,468.77 C 181.85,464.62 163.86,458.07 146.22,450.07 C 128.58,442.07 110.27,433.05 94.3,420.77 C 78.33,408.48 61.94,393.55 50.39,376.36 C 38.84,359.17 29.2,338.09 25.0,317.64 C 20.8,297.19 22.8,274.31 25.2,253.64 C 27.6,232.97 32.63,212.54 39.43,193.64 C 46.23,174.74 55.6,156.8 65.99,140.23 C 76.38,123.66 88.45,108.19 101.75,94.22 C 115.05,80.25 129.82,67.39 145.78,56.42 C 161.74,45.45 179.15,33.64 197.49,28.4 C 215.83,23.16 236.24,25.51 255.81,25.0 C 275.38,24.49 294.94,23.05 314.93,25.33 C 334.92,27.61 358.51,28.66 375.73,38.7 C 392.95,48.74 406.29,68.81 418.26,85.54 C 430.23,102.27 439.61,120.78 447.54,139.09 C 455.47,157.4 461.25,176.31 465.83,195.4 C 470.41,214.49 473.52,233.82 475.0,253.64"
                    fill="url(#heroBurgundySheen)"
                  />
                </svg>
              </motion.div>

              {/* Om's Full-Body Portrait Cutout in front of shape */}
              <img
                src="/images/om-transparent.png"
                alt="Om Shrikhande - Executive Software Architect"
                className="h-full w-auto max-w-[90%] object-contain z-10 drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)] hover:scale-[1.02] transition-transform duration-500 select-none"
                loading="eager"
              />

              {/* ━━━━━━━━━━━ FLOATING GITHUB ACHIEVEMENT BADGES ━━━━━━━━━━━ */}
              {badges.map(badge => (
                <motion.a
                  key={badge.id}
                  href="https://github.com/OmShrikhande?tab=achievements"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: badge.floatConfig.y,
                    rotate: badge.floatConfig.rotate,
                  }}
                  transition={{
                    opacity: { duration: 0.5, delay: badge.floatConfig.delay },
                    scale: { duration: 0.5, delay: badge.floatConfig.delay },
                    y: {
                      duration: badge.floatConfig.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    rotate: {
                      duration: badge.floatConfig.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                  }}
                  whileHover={{ scale: 1.15, rotate: 0 }}
                  className={`absolute ${badge.position} z-20 group cursor-pointer`}
                  title={`${badge.title} — ${badge.subtitle}`}
                >
                  <div className="liquid-glass-pill relative p-1.5 rounded-full group-hover:border-[var(--color-accent)] group-hover:shadow-[0_0_20px_var(--color-accent-glow)] transition-all">
                    <img
                      src={badge.img}
                      alt={badge.title}
                      className="w-11 h-11 sm:w-13 sm:h-13 md:w-14 md:h-14 object-contain filter drop-shadow-sm select-none"
                      loading="eager"
                    />

                    {/* Multiplier Tag (for Pull Shark x2) */}
                    {badge.multiplier && (
                      <span className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full text-[9px] font-black font-mono bg-[#f6b092] text-[#2c1507] border border-[#d68560] shadow-sm">
                        {badge.multiplier}
                      </span>
                    )}

                    {/* Hover Tooltip Card */}
                    <div className="absolute left-1/2 -translate-x-1/2 -top-9 px-2.5 py-1 rounded-lg bg-[var(--color-surface-elevated)] border border-[var(--color-surface-border)] text-[10px] font-mono text-[var(--color-text-primary)] font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-top-10 transition-all shadow-md z-30">
                      {badge.title}
                    </div>
                  </div>
                </motion.a>
              ))}

              {/* Subtle ground reflection / floor shadow */}
              <div className="absolute -bottom-2 w-3/4 h-6 rounded-[100%] bg-black/40 blur-xl pointer-events-none z-0" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="console-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            <HeroSystemConsole />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
