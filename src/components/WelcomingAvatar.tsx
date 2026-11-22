import React, { useState, useRef } from 'react'
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion'
import { Sparkles, Terminal } from 'lucide-react'

export default function WelcomingAvatar() {
  const [imgLoaded, setImgLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Smooth mouse 3D perspective tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 220 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[440px] mx-auto flex flex-col items-center justify-center select-none py-2"
      style={{ perspective: 1000 }}
    >
      {/* 1. Ambient soft glow disc behind avatar */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div
          className="w-72 h-72 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-25 transition-all duration-700 animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(245,158,11,0.08) 50%, transparent 70%)',
          }}
        />
      </div>

      {/* 2. Floating Welcoming Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.5, ease: 'easeOut' }}
        className="absolute -top-3 sm:top-1 right-2 sm:-right-2 z-30 pointer-events-auto"
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="px-4 py-2 rounded-2xl rounded-bl-sm bg-[#0a1020]/90 backdrop-blur-xl border border-white/12 shadow-[0_10px_25px_rgba(0,0,0,0.6)] text-xs flex items-center gap-2.5 text-slate-100"
        >
          <motion.span
            animate={{ rotate: [0, 22, -10, 22, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.5 }}
            className="text-base inline-block origin-bottom select-none"
          >
            👋
          </motion.span>
          <span className="font-medium text-slate-200 text-xs sm:text-sm">
            Hi, I'm Om — welcome!
          </span>
        </motion.div>
      </motion.div>

      {/* 3. Free-Sized Transparent Avatar with 3D Parallax & Breathing Motion */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative z-10 w-full flex items-center justify-center cursor-pointer"
        title="Interactive 3D Avatar of Om Shrikhande"
      >
        <div className="relative w-full max-w-[340px] sm:max-w-[380px] flex items-center justify-center">
          <motion.img
            src="/images/om-waving.gif"
            alt="Om Shrikhande - 3D Digital Avatar actively waving"
            loading="eager"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
              ;(e.target as HTMLImageElement).src = '/images/om-waving-avatar-opt.png'
            }}
            className={`w-full h-auto max-h-[460px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)] transition-all duration-500 ${
              imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          />

          {/* Sparkle highlights */}
          <motion.div
            className="absolute top-2 left-6 text-blue-400 opacity-70 pointer-events-none"
            animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 2.8, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4" />
          </motion.div>
          <motion.div
            className="absolute bottom-20 right-4 text-amber-300 opacity-60 pointer-events-none"
            animate={{ scale: [1.2, 0.9, 1.2], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: 0.6 }}
          >
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
        </div>
      </motion.div>

      {/* 4. Floating Status Terminal Pill underneath avatar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mt-3 z-20 w-[94%] max-w-[360px]"
      >
        <div className="px-4 py-2.5 rounded-xl bg-[#080d1a]/90 backdrop-blur-xl border border-white/[0.08] shadow-2xl flex items-center justify-between text-xs text-slate-200">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <div>
              <p className="font-semibold text-white tracking-wide text-xs">
                Om Shrikhande
              </p>
              <p className="text-[10px] text-blue-400 font-mono">
                Full-Stack Engineer & Architect
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-[10px] font-mono text-slate-400 border border-white/[0.05]">
            Nagpur, IN
          </span>
        </div>
      </motion.div>
    </div>
  )
}
