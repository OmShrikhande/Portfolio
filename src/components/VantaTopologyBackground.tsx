import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '@theme/ThemeContext'
// @ts-ignore
import TOPOLOGY from 'vanta/dist/vanta.topology.min'

export default function VantaTopologyBackground() {
  const vantaRef = useRef<HTMLDivElement>(null)
  const effectRef = useRef<any>(null)
  const location = useLocation()
  const { mode } = useTheme()
  const isDark = mode === 'dark'

  // If on 404 page, do not render Vanta to avoid interference with custom Jujutsu / Kernel backdrops
  const is404 = location.pathname !== '/' &&
    location.pathname !== '/about' &&
    location.pathname !== '/projects' &&
    location.pathname !== '/contact' &&
    location.pathname !== '/terminal'

  useEffect(() => {
    if (is404) {
      if (effectRef.current) {
        try { effectRef.current.destroy() } catch (e) { }
        effectRef.current = null
      }
      return
    }

    if (!vantaRef.current) return
    const p5Global = typeof window !== 'undefined' ? (window as any).p5 : null
    if (!p5Global) return

    const lineColor = isDark ? 0xff1e38 : 0x790b13
    const bgColor = isDark ? 0x08080a : 0xfff0dc

    try {
      if (effectRef.current) {
        try { effectRef.current.destroy() } catch (e) { }
        effectRef.current = null
      }

      effectRef.current = TOPOLOGY({
        el: vantaRef.current,
        p5: p5Global,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 2.2,
        scaleMobile: 3.2,
        color: lineColor,
        backgroundColor: bgColor,
      })
    } catch (err) {
      console.warn('Vanta Topology initialization notice:', err)
    }

    return () => {
      if (effectRef.current) {
        try {
          effectRef.current.destroy()
        } catch (e) { }
        effectRef.current = null
      }
    }
  }, [isDark, is404])

  if (is404) return null

  return (
    <div
      ref={vantaRef}
      className={`fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-500 ${isDark ? 'opacity-35 mix-blend-screen' : 'opacity-25'
        }`}
      aria-hidden="true"
    />
  )
}
