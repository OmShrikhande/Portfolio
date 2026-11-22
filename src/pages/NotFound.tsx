import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTheme } from '@theme/ThemeContext'
import { Sparkles, ArrowLeft, Skull } from 'lucide-react'
import DomainExpansionCanvas from '@components/DomainExpansionCanvas'

export default function NotFound() {
  const { mode } = useTheme()
  const isDark = mode === 'dark'

  return (
    <div
      className={`min-h-screen pt-16 pb-12 flex items-center justify-center px-4 relative overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#060608] text-white' : 'bg-[#FFF0DC] text-[#140305]'
      }`}
    >
      {isDark ? (
        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
        /* DARK MODE: CREEPY & SCARY DEMONIC TUX LOGO & HORROR QUOTE      */
        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
        <motion.div
          key="dark-404"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-lg text-center"
        >
          {/* Blood-Red Ambient Threat Core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-rose-600/20 blur-[140px] pointer-events-none" />

          {/* Truly Creepy Horror Tux Mascot Logo (Transparent Emblem, No Square Box) */}
          <div className="relative mx-auto w-44 sm:w-52 mb-6 flex items-center justify-center">
            {/* Ominous Pulsing Crimson Fog behind figure */}
            <div className="absolute inset-0 rounded-full bg-rose-600/35 blur-2xl animate-pulse" />

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 w-full flex items-center justify-center select-none"
            >
              <img
                src="/images/creepy-tux.png"
                alt="Creepy Corrupted Linux Mascot"
                className="w-full h-auto object-contain filter drop-shadow-[0_0_35px_rgba(255,30,56,0.85)]"
                loading="eager"
              />
            </motion.div>
          </div>

          {/* Streamlined Minimalist Horror Card */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[#0a0a0e]/95 border border-rose-600/40 shadow-[0_0_60px_rgba(255,30,56,0.3)] backdrop-blur-2xl space-y-4 font-mono">
            {/* Ominous Sector Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 border border-rose-500/40 text-rose-400">
              <Skull size={13} className="animate-pulse" />
              <span>FATAL_SECTOR // 0x00000404</span>
            </div>

            {/* Massive Bleeding 404 */}
            <h1 className="text-7xl sm:text-8xl font-black text-rose-500 tracking-tighter leading-none filter drop-shadow-[0_0_25px_rgba(255,30,56,0.8)]">
              404
            </h1>

            {/* Disturbing Horror Title */}
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-widest uppercase">
              IT FEELS YOUR BREATH.
            </h2>

            {/* Chilling Disturbing Quote */}
            <p className="text-sm sm:text-base text-rose-200/90 font-serif italic max-w-sm mx-auto leading-relaxed">
              "It was not the page that was lost. It was you. And now it knows you are here."
            </p>

            {/* Single Emergency Escape CTA */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_30px_rgba(255,30,56,0.8)] hover:scale-[1.03]"
              >
                <ArrowLeft size={14} />
                <span>Escape Before It Awakens</span>
              </Link>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
        /* LIGHT MODE: JUJUTSU KAISEN DOMAIN EXPANSION (ANIMATED IN CODE) */
        /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
        <div className="relative z-10 w-full min-h-screen flex items-center justify-center py-8 overflow-hidden">
          {/* Coded Domain Expansion Canvas Animation (Behind the text & characters) */}
          <DomainExpansionCanvas className="absolute inset-0 w-full h-full z-0" />

          {/* ━━━━━━━━━━━ GOJO SATORU (CHILLING LEANING ON LEFT SCREEN BORDER) ━━━━━━━━━━━ */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-0 bottom-0 z-20 pointer-events-none select-none flex flex-col items-start justify-end"
            style={{ height: '86vh', maxHeight: '880px' }}
          >
            {/* Gojo Floating Badge */}
            <div className="ml-5 sm:ml-8 mb-4 px-3.5 py-1.5 rounded-full bg-white/95 border border-cyan-500/40 text-cyan-900 text-xs font-mono font-bold tracking-wider shadow-lg flex items-center gap-2 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-ping" />
              <span>五条 悟 // GOJO SATORU</span>
            </div>

            {/* Gojo Full-Body Cutout leaning directly flush on left window border */}
            <img
              src="/images/gojo-chilling.png"
              alt="Satoru Gojo Chilling"
              className="h-full w-auto object-contain filter drop-shadow-[0_20px_45px_rgba(56,189,248,0.4)]"
              loading="eager"
            />
          </motion.div>

          {/* ━━━━━━━━━━━ RYOMEN SUKUNA (CURSE LOUNGING ON RIGHT SCREEN BORDER) ━━━━━━━━━━━ */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 bottom-0 z-20 pointer-events-none select-none flex flex-col items-end justify-end"
            style={{ height: '86vh', maxHeight: '880px' }}
          >
            {/* Sukuna Floating Badge */}
            <div className="mr-5 sm:mr-8 mb-4 px-3.5 py-1.5 rounded-full bg-white/95 border border-rose-500/40 text-rose-950 text-xs font-mono font-bold tracking-wider shadow-lg flex items-center gap-2 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
              <span>両面 宿儺 // RYOMEN SUKUNA</span>
            </div>

            {/* Sukuna Full-Body Cutout leaning directly flush on right window border */}
            <img
              src="/images/sukuna-chilling.png"
              alt="Ryomen Sukuna King of Curses"
              className="h-full w-auto object-contain filter drop-shadow-[0_20px_45px_rgba(244,63,94,0.4)]"
              loading="eager"
            />
          </motion.div>

          {/* ━━━━━━━━━━━ CENTER: STREAMLINED MINIMAL 404 CARD ━━━━━━━━━━━ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-30 w-full max-w-md lg:max-w-lg text-center px-4"
          >
            <div className="p-7 sm:p-9 rounded-3xl bg-[#fae8d4]/90 border border-[#790B13]/25 shadow-[0_25px_60px_-15px_rgba(121,11,19,0.25)] backdrop-blur-xl space-y-4">
              {/* Domain Pill Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-[#790B13]/10 border border-[#790B13]/30 text-[#790B13]">
                <Sparkles size={13} className="text-purple-700 animate-spin" />
                <span>領域展開 // DOMAIN EXPANSION</span>
              </div>

              {/* Massive 404 with Domain Glow */}
              <h1 className="text-7xl sm:text-9xl font-black text-[#790B13] tracking-tighter leading-none py-1 filter drop-shadow-sm">
                404
              </h1>

              {/* Punchy Title */}
              <h2 className="text-xl sm:text-2xl font-black text-[#140305] tracking-tight uppercase">
                Uncharted Void
              </h2>

              {/* Minimal Iconic Anime Line */}
              <p className="text-sm sm:text-base text-[#400b10] italic font-medium max-w-sm mx-auto leading-relaxed">
                "Throughout Heaven and Earth, this URL alone does not exist."
              </p>

              {/* Clean Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#790B13] hover:bg-[#96111b] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_6px_25px_rgba(121,11,19,0.35)] hover:scale-[1.02]"
                >
                  <ArrowLeft size={14} />
                  <span>Dispel Domain & Return Home</span>
                </Link>
                <Link
                  to="/projects"
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white/90 border border-[#790B13]/30 hover:border-[#790B13] text-[#140305] font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm hover:scale-[1.02]"
                >
                  <span>View Projects</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
