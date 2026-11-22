import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Compass,
  RotateCcw,
  Sparkles,
  Calendar,
  Layers,
  Star,
  X,
  Eye,
  ArrowRight,
  Grid,
} from 'lucide-react'
import { Project } from '@types/index'

interface ProjectCorridor3DProps {
  projects: Project[]
  onSwitchToGrid?: () => void
  getTagColor: (tech: string) => string
}

// Constants for the circular arc bending corridor
const CORRIDOR_RADIUS = 2600 // Radius of curvature in pixels (constant curvature)
const CORRIDOR_HALF_WIDTH = 450 // Half width: corridor is 900px wide
const CORRIDOR_HEIGHT = 560 // Ceiling to floor height
const FRAME_SPACING = 950 // Distance between project picture frames along the arc
const STEP = 420 // Distance between structural segments

// Function to calculate exact circular arc geometry bending to the left
function getCorridorNode(dist: number) {
  const phi = Math.max(0, dist) / CORRIDOR_RADIUS
  const yawRad = phi
  const yawDeg = (phi * 180) / Math.PI
  // Center of curvature is at (-CORRIDOR_RADIUS, 0)
  // At phi=0: x=0, z=0, yaw=0. Tangent points along -Z.
  // As phi increases: x curves left (negative), z progresses forward (negative), yaw turns left.
  const x = -CORRIDOR_RADIUS * (1 - Math.cos(phi))
  const z = -CORRIDOR_RADIUS * Math.sin(phi)
  return { x, z, yawDeg, yawRad, phi }
}

export default function ProjectCorridor3D({
  projects,
  onSwitchToGrid,
  getTagColor,
}: ProjectCorridor3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)

  const TOTAL_DEPTH = Math.max(1, projects.length) * FRAME_SPACING

  // Navigation & Camera State
  const [targetDist, setTargetDist] = useState<number>(0)
  const [currentDist, setCurrentDist] = useState<number>(0)
  const [isAutoTour, setIsAutoTour] = useState<boolean>(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null)

  // Camera side-look interpolation (for hovering to that side)
  const [cameraYawOffset, setCameraYawOffset] = useState<number>(0)
  const [cameraXOffset, setCameraXOffset] = useState<number>(0)

  // Current active project based on distance
  const activeIndex = useMemo(() => {
    const idx = Math.round(currentDist / FRAME_SPACING)
    return Math.max(0, Math.min(projects.length - 1, idx))
  }, [currentDist, projects.length])

  // Effective selected project for detailed view (inspected takes priority over hovered)
  const effectiveIndex = inspectedIndex !== null ? inspectedIndex : hoveredIndex

  // ━━━━━━━━━━━━━━━━ PRECOMPUTE 3D POSITIONS FOR ALL PROJECTS ━━━━━━━━━━━━━━━━
  const framePositions = useMemo(() => {
    return projects.map((project, idx) => {
      const dist = (idx + 0.8) * FRAME_SPACING
      const node = getCorridorNode(dist)
      const isLeft = idx % 2 === 0
      const side = isLeft ? ('left' as const) : ('right' as const)

      // Exact radial coordinates along circular arc
      const wallRadius = isLeft
        ? CORRIDOR_RADIUS - CORRIDOR_HALF_WIDTH + 14
        : CORRIDOR_RADIUS + CORRIDOR_HALF_WIDTH - 14

      const posX = -CORRIDOR_RADIUS + wallRadius * Math.cos(node.phi)
      const posZ = -wallRadius * Math.sin(node.phi)
      const posY = 0 // eye level on wall

      // Wall frame rotation facing towards corridor center
      // Left wall: facing right towards center (+90deg)
      // Right wall: facing left towards center (-90deg)
      const rotY = isLeft ? node.yawDeg + 90 : node.yawDeg - 90

      return {
        project,
        idx,
        dist,
        side,
        x: posX,
        y: posY,
        z: posZ,
        rotY,
        yawDeg: node.yawDeg,
      }
    })
  }, [projects])

  // ━━━━━━━━━━━━━━━━ PRECOMPUTE CORRIDOR ARCHES & WALL SECTIONS ━━━━━━━━━━━━━━━━
  const corridorSegments = useMemo(() => {
    const segments = []
    const count = Math.ceil((TOTAL_DEPTH + 2400) / STEP)
    for (let i = 0; i <= count; i++) {
      const dist = i * STEP
      const archNode = getCorridorNode(dist)
      const midDist = (i + 0.5) * STEP
      const midNode = getCorridorNode(midDist)
      segments.push({
        id: i,
        dist,
        archNode,
        midDist,
        midNode,
        isArch: i % 2 === 0, // Every second segment has an architectural bulkhead arch
      })
    }
    return segments
  }, [TOTAL_DEPTH])

  // ━━━━━━━━━━━━━━━━ DRAG / WHEEL INPUT CONTROLS ━━━━━━━━━━━━━━━━
  const isDraggingRef = useRef(false)
  const startDragYRef = useRef(0)
  const startDistRef = useRef(0)

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault()
      e.stopPropagation()
      // If auto-touring, stop on manual input
      if (isAutoTour) setIsAutoTour(false)

      setTargetDist((prev) => {
        // Smooth normalization for both trackpad swipe and mouse wheel
        const delta = Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 2.2
        const next = prev + delta
        return Math.max(0, Math.min(TOTAL_DEPTH, next))
      })
    },
    [isAutoTour, TOTAL_DEPTH]
  )

  useEffect(() => {
    // Intercept wheel events at window level with capture to prevent any outer page/footer scroll
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })
    return () => window.removeEventListener('wheel', handleWheel, { capture: true })
  }, [handleWheel])

  // Pointer drag events for gliding
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true
    startDragYRef.current = e.clientY
    startDistRef.current = targetDist
    if (isAutoTour) setIsAutoTour(false)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return
    const diff = startDragYRef.current - e.clientY
    setTargetDist(() => {
      const next = startDistRef.current + diff * 3.5
      return Math.max(0, Math.min(TOTAL_DEPTH, next))
    })
  }

  const handlePointerUp = () => {
    isDraggingRef.current = false
  }

  // Keyboard Navigation (Arrow Keys / W S / Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectedIndex(null)
        setHoveredIndex(null)
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'PageDown') {
        e.preventDefault()
        if (isAutoTour) setIsAutoTour(false)
        setTargetDist((prev) => Math.min(TOTAL_DEPTH, prev + FRAME_SPACING))
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'PageUp') {
        e.preventDefault()
        if (isAutoTour) setIsAutoTour(false)
        setTargetDist((prev) => Math.max(0, prev - FRAME_SPACING))
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        // Look to left wall
        setCameraYawOffset((prev) => (prev > 0 ? 0 : 34))
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        // Look to right wall
        setCameraYawOffset((prev) => (prev < 0 ? 0 : -34))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAutoTour, TOTAL_DEPTH, FRAME_SPACING])

  // ━━━━━━━━━━━━━━━━ ANIMATION TICK & CAMERA LERP LOOP ━━━━━━━━━━━━━━━━
  useEffect(() => {
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastTime) / 1000
      lastTime = now

      // Auto tour progression
      if (isAutoTour) {
        setTargetDist((prev) => {
          let next = prev + 500 * dt
          if (next >= TOTAL_DEPTH) next = 0
          return next
        })
      }

      // Smooth camera interpolation towards target distance
      setCurrentDist((curr) => {
        const diff = targetDist - curr
        if (Math.abs(diff) < 0.2) return targetDist
        return curr + diff * 0.08
      })

      // Target side view offset when hovering or inspecting a frame
      let targetYawOffset = 0
      let targetXOffset = 0

      if (effectiveIndex !== null) {
        const isLeft = effectiveIndex % 2 === 0
        // Turn towards the wall:
        // Left wall is at +90deg relative to trajectory, so camera turns left (+34deg) and pans slightly right (+100px)
        // Right wall is at -90deg, so camera turns right (-34deg) and pans slightly left (-100px)
        targetYawOffset = isLeft ? 34 : -34
        targetXOffset = isLeft ? 90 : -90
      }

      setCameraYawOffset((curr) => {
        const diff = targetYawOffset - curr
        return Math.abs(diff) < 0.1 ? targetYawOffset : curr + diff * 0.09
      })

      setCameraXOffset((curr) => {
        const diff = targetXOffset - curr
        return Math.abs(diff) < 0.1 ? targetXOffset : curr + diff * 0.09
      })

      animationFrameRef.current = requestAnimationFrame(tick)
    }

    animationFrameRef.current = requestAnimationFrame(tick)
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    }
  }, [targetDist, isAutoTour, TOTAL_DEPTH, effectiveIndex])

  // Current camera trajectory values
  const cameraNode = useMemo(() => getCorridorNode(currentDist), [currentDist])

  // Total camera orientation and position in world
  const totalCameraYaw = cameraNode.yawDeg + cameraYawOffset
  const totalCameraX = cameraNode.x + cameraXOffset * Math.cos(cameraNode.yawRad)
  const totalCameraZ = cameraNode.z - cameraXOffset * Math.sin(cameraNode.yawRad)

  // Helper to jump to a specific project
  const jumpToProject = (idx: number) => {
    if (isAutoTour) setIsAutoTour(false)
    setTargetDist(idx * FRAME_SPACING)
    setInspectedIndex(idx)
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative w-full h-screen overflow-hidden select-none bg-[#050608] text-white font-sans"
      style={{ touchAction: 'none' }}
    >
      {/* ━━━━━━━━━━━ 1. TOP STATUS & CONTROL OVERLAY ━━━━━━━━━━━ */}
      <header className="absolute top-16 sm:top-20 left-0 right-0 z-30 px-4 sm:px-8 py-3 flex items-center justify-between pointer-events-auto bg-gradient-to-b from-[#050608]/90 via-[#050608]/50 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)] shadow-[0_0_15px_var(--color-accent-glow)]">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--color-accent)] font-semibold">
                SPATIAL GALLERY · BENDING CORRIDOR
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h1 className="text-sm sm:text-base font-black tracking-tight text-[var(--color-text-primary)]">
              Interactive 3D Systems Vault
            </h1>
          </div>
        </div>

        {/* Action Controls & Mode Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Autoplay Tour Button */}
          <button
            onClick={() => setIsAutoTour(!isAutoTour)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-medium flex items-center gap-1.5 transition-all ${
              isAutoTour
                ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)] shadow-[0_0_15px_var(--color-accent-glow)]'
                : 'bg-[var(--color-surface)]/80 hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] border-[var(--color-surface-border)]'
            }`}
            title="Auto-cruise through the corridor"
          >
            {isAutoTour ? <Pause size={13} /> : <Play size={13} />}
            <span className="hidden sm:inline">{isAutoTour ? 'Pause Cruise' : 'Auto Cruise'}</span>
          </button>

          {/* Reset Position Button */}
          <button
            onClick={() => {
              setIsAutoTour(false)
              setTargetDist(0)
              setInspectedIndex(null)
              setHoveredIndex(null)
            }}
            className="p-2 rounded-xl bg-[var(--color-surface)]/80 hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] border border-[var(--color-surface-border)] transition-colors"
            title="Reset to entrance"
          >
            <RotateCcw size={14} />
          </button>

          {/* Switch to 2D Grid Mode */}
          {onSwitchToGrid && (
            <button
              onClick={onSwitchToGrid}
              className="px-3.5 py-1.5 rounded-xl bg-[var(--color-surface)]/90 hover:bg-[var(--color-surface-hover)] text-[var(--color-text-primary)] border border-[var(--color-surface-border)] hover:border-[var(--color-accent)] text-xs font-mono font-semibold flex items-center gap-2 transition-all shadow-sm"
              title="Switch to 2D Catalog Grid View"
            >
              <Grid size={13} className="text-[var(--color-accent)]" />
              <span className="hidden md:inline">Catalog Grid</span>
            </button>
          )}
        </div>
      </header>

      {/* ━━━━━━━━━━━ 2. AMBIENT ATMOSPHERIC BACKGROUND ━━━━━━━━━━━ */}
      {/* Subtle depth vignette at perimeter */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(5,6,8,0.7) 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050608] to-transparent pointer-events-none z-10" />

      {/* ━━━━━━━━━━━ 3. 3D CORRIDOR PERSPECTIVE WORLD ━━━━━━━━━━━ */}
      <div
        className="w-full h-full relative"
        style={{
          perspective: '1000px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="w-full h-full absolute inset-0 will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(0, 0, 750px) rotateY(${-totalCameraYaw}deg) translate3d(${-totalCameraX}px, 0, ${-totalCameraZ}px)`,
          }}
        >
          {/* ────── CORRIDOR ARCHITECTURAL SEGMENTS (Floor, Continuous Wall Panels, Bulkhead Arches) ────── */}
          {corridorSegments.map((seg) => {
            const relDist = seg.dist - currentDist
            if (relDist < -1800 || relDist > 5500) return null

            return (
              <React.Fragment key={seg.id}>
                {/* 1. Structural Section (Floor, Left Wall Panel, Right Wall Panel, Ceiling Guide) */}
                <div
                  className="absolute left-1/2 top-1/2 pointer-events-none"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `translate3d(${seg.midNode.x}px, 0, ${seg.midNode.z}px) rotateY(${seg.midNode.yawDeg}deg)`,
                  }}
                >
                  {/* Floor Runway: Flat at Y = +CORRIDOR_HEIGHT/2 */}
                  <div
                    className="absolute"
                    style={{
                      width: `${CORRIDOR_HALF_WIDTH * 2}px`,
                      height: '430px',
                      left: `${-CORRIDOR_HALF_WIDTH}px`,
                      top: '-215px',
                      transform: `translateY(${CORRIDOR_HEIGHT / 2}px) rotateX(90deg)`,
                      background:
                        'radial-gradient(circle at 50% 50%, rgba(18, 22, 30, 0.96) 0%, rgba(8, 10, 15, 0.99) 100%)',
                      borderLeft: '3px solid rgba(255, 30, 56, 0.65)',
                      borderRight: '3px solid rgba(255, 30, 56, 0.65)',
                      boxShadow:
                        'inset 0 0 40px rgba(0,0,0,0.85), 0 0 25px rgba(255, 30, 56, 0.2)',
                    }}
                  >
                    {/* Floor Runway Light Dashes */}
                    <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 border-l border-dashed border-red-500/40 opacity-70" />
                    <div className="absolute inset-x-8 top-1/2 h-px bg-white/5" />
                  </div>

                  {/* Left Wall Panel (Inner Curve): Continuous curving wall on the left */}
                  <div
                    className="absolute"
                    style={{
                      width: '360px',
                      height: `${CORRIDOR_HEIGHT}px`,
                      left: '-180px',
                      top: `${-CORRIDOR_HEIGHT / 2}px`,
                      transform: `translateX(${-CORRIDOR_HALF_WIDTH}px) rotateY(90deg)`,
                      background:
                        'linear-gradient(180deg, rgba(12, 16, 24, 0.95) 0%, rgba(8, 10, 15, 0.98) 100%)',
                      borderBottom: '2px solid rgba(255, 30, 56, 0.55)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8), 0 0 15px rgba(255, 30, 56, 0.15)',
                    }}
                  >
                    {/* Cyber Wall Seams & Neon Accent Strip */}
                    <div className="absolute inset-x-0 bottom-4 h-0.5 bg-red-500/40 shadow-[0_0_8px_rgba(255,30,56,0.4)]" />
                    <div className="absolute inset-y-0 left-1/3 w-px bg-white/5" />
                    <div className="absolute inset-y-0 right-1/3 w-px bg-white/5" />
                  </div>

                  {/* Right Wall Panel (Outer Curve): Continuous curving wall on the right */}
                  <div
                    className="absolute"
                    style={{
                      width: '510px',
                      height: `${CORRIDOR_HEIGHT}px`,
                      left: '-255px',
                      top: `${-CORRIDOR_HEIGHT / 2}px`,
                      transform: `translateX(${CORRIDOR_HALF_WIDTH}px) rotateY(-90deg)`,
                      background:
                        'linear-gradient(180deg, rgba(12, 16, 24, 0.95) 0%, rgba(8, 10, 15, 0.98) 100%)',
                      borderBottom: '2px solid rgba(255, 30, 56, 0.55)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8), 0 0 15px rgba(255, 30, 56, 0.15)',
                    }}
                  >
                    {/* Cyber Wall Seams & Neon Accent Strip */}
                    <div className="absolute inset-x-0 bottom-4 h-0.5 bg-red-500/40 shadow-[0_0_8px_rgba(255,30,56,0.4)]" />
                    <div className="absolute inset-y-0 left-1/4 w-px bg-white/5" />
                    <div className="absolute inset-y-0 right-1/4 w-px bg-white/5" />
                  </div>

                  {/* Overhead Cyber Conduit & Lattice Guide */}
                  <div
                    className="absolute"
                    style={{
                      width: `${CORRIDOR_HALF_WIDTH * 2}px`,
                      height: '430px',
                      left: `${-CORRIDOR_HALF_WIDTH}px`,
                      top: '-215px',
                      transform: `translateY(${-CORRIDOR_HEIGHT / 2}px) rotateX(90deg)`,
                      borderLeft: '1px dashed rgba(255, 30, 56, 0.35)',
                      borderRight: '1px dashed rgba(255, 30, 56, 0.35)',
                      background:
                        'radial-gradient(ellipse at 50% 50%, rgba(255, 30, 56, 0.04) 0%, transparent 80%)',
                    }}
                  >
                    {/* Luminous Center Fiber Rail */}
                    <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[var(--color-accent)]/25 blur-[1px] shadow-[0_0_12px_var(--color-accent-glow)]" />
                  </div>
                </div>

                {/* 2. Cyber Bulkhead Arch Ring (every second segment) */}
                {seg.isArch && (
                  <div
                    className="absolute left-1/2 top-1/2 pointer-events-none"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `translate3d(${seg.archNode.x}px, 0, ${seg.archNode.z}px) rotateY(${seg.archNode.yawDeg}deg)`,
                    }}
                  >
                    <div
                      style={{
                        width: `${CORRIDOR_HALF_WIDTH * 2 + 10}px`,
                        height: `${CORRIDOR_HEIGHT}px`,
                        left: `${-CORRIDOR_HALF_WIDTH - 5}px`,
                        top: `${-CORRIDOR_HEIGHT / 2}px`,
                        borderLeft: '3px solid rgba(255, 30, 56, 0.75)',
                        borderRight: '3px solid rgba(255, 30, 56, 0.75)',
                        borderTop: '3px solid rgba(255, 30, 56, 0.55)',
                        boxShadow: '0 0 25px rgba(255, 30, 56, 0.3)',
                        borderRadius: '12px 12px 0 0',
                        position: 'absolute',
                      }}
                    >
                      {/* Arch Top Portal Plate */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-[#0d1117] border border-red-500/50 text-[9px] font-mono font-bold text-red-400 shadow-[0_0_10px_rgba(255,30,56,0.35)]">
                        SECTOR {((seg.dist / 1000) + 1).toFixed(1)}k
                      </div>
                    </div>
                  </div>
                )}
              </React.Fragment>
            )
          })}

          {/* ────── PROJECT PICTURE FRAMES MOUNTED ON WALLS ────── */}
          {framePositions.map((item) => {
            const relDist = item.dist - currentDist
            // Cull frames too far behind or ahead
            if (relDist < -1400 || relDist > 4500) return null

            const isHovered = hoveredIndex === item.idx
            const isInspected = inspectedIndex === item.idx
            const isFocused = isHovered || isInspected
            const isLeft = item.side === 'left'

            return (
              <div
                key={item.project.id}
                onMouseEnter={() => setHoveredIndex(item.idx)}
                onMouseLeave={() => setHoveredIndex((prev) => (prev === item.idx ? null : prev))}
                onClick={() => setInspectedIndex((prev) => (prev === item.idx ? null : item.idx))}
                className="absolute left-1/2 top-1/2 pointer-events-auto cursor-pointer group"
                style={{
                  transformStyle: 'preserve-3d',
                  // Place frame on curved wall tangent
                  transform: `translate3d(${item.x}px, ${item.y}px, ${item.z}px) rotateY(${item.rotY}deg) ${
                    isFocused ? 'translateZ(45px)' : 'translateZ(0px)'
                  }`,
                  transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                  width: '440px',
                  height: '300px',
                  marginLeft: '-220px',
                  marginTop: '-150px',
                }}
              >
                {/* ━━━━━━━━━━ FRAME HOVER HALO / BEZEL ━━━━━━━━━━ */}
                <div
                  className={`relative w-full h-full rounded-2xl p-3.5 transition-all duration-500 backdrop-blur-xl ${
                    isFocused
                      ? 'bg-[#0f141e]/95 border-2 border-[var(--color-accent)] shadow-[0_0_35px_var(--color-accent-glow),0_20px_50px_rgba(0,0,0,0.85)] scale-105'
                      : 'bg-[#0b0e14]/85 border border-white/15 hover:border-[var(--color-accent)]/70 shadow-[0_15px_35px_rgba(0,0,0,0.65)]'
                  }`}
                >
                  {/* Top Frame Bezel Header */}
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[10px] font-mono">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.project.featured
                            ? 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'
                            : 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                        }`}
                      />
                      <span className="text-[var(--color-text-secondary)] uppercase">
                        {item.side.toUpperCase()} WALL · FRAME #{item.idx + 1}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[var(--color-accent)] font-semibold">
                      {item.project.category}
                    </span>
                  </div>

                  {/* Picture Canvas Inside Frame */}
                  <div className="relative w-full h-44 rounded-xl overflow-hidden bg-black/50 border border-white/10">
                    <img
                      src={item.project.image}
                      alt={item.project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget
                        target.onerror = null
                        target.src =
                          'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=75&auto=format&fit=crop'
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e14] via-transparent to-transparent opacity-80" />

                    {/* Featured star badge */}
                    {item.project.featured && (
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1">
                        <Star size={10} className="fill-amber-400 text-amber-400" />
                        <span>Featured</span>
                      </div>
                    )}

                    {/* Hover indicator pill */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                        isFocused ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--color-accent)] text-white shadow-lg flex items-center gap-1.5 animate-pulse">
                        <Eye size={12} />
                        <span>{isInspected ? 'Inspecting' : 'Click to Inspect'}</span>
                      </span>
                    </div>
                  </div>

                  {/* ━━━━━━━━━━ PROMINENT DATE PLAQUE BELOW FRAME ━━━━━━━━━━ */}
                  <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 text-[var(--color-accent)]">
                        <Calendar size={13} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[12px] font-black font-mono tracking-tight text-[var(--color-text-primary)]">
                          {item.project.date || 'ACTIVE RELEASE'}
                        </span>
                        <span className="text-[10px] text-[var(--color-text-muted)] truncate max-w-[200px]">
                          {item.project.title}
                        </span>
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-[var(--color-accent)] flex items-center gap-1">
                      <span>Explore</span>
                      <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* ━━━━━━━━━━ FLOATING 3D HOLOGRAM DETAIL PANEL (When Focused) ━━━━━━━━━━ */}
                <AnimatePresence>
                  {isFocused && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92, y: 10 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute top-0 w-[380px] sm:w-[420px] rounded-2xl p-6 bg-[#090d14]/95 border-2 border-[var(--color-accent)] shadow-[0_0_40px_rgba(0,0,0,0.9),0_0_25px_var(--color-accent-glow)] backdrop-blur-2xl z-50 text-left pointer-events-auto ${
                        isLeft ? 'left-full ml-4' : 'right-full mr-4'
                      }`}
                    >
                      {/* Close button if pinned */}
                      {isInspected && (
                        <button
                          onClick={() => setInspectedIndex(null)}
                          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
                          title="Close Detail"
                        >
                          <X size={14} />
                        </button>
                      )}

                      {/* Header */}
                      <div className="flex items-center gap-2 mb-2 text-xs font-mono">
                        <span className="px-2.5 py-0.5 rounded-full bg-[var(--color-accent)]/20 border border-[var(--color-accent)]/40 text-[var(--color-accent)] font-semibold">
                          {item.project.category}
                        </span>
                        <span className="text-[var(--color-text-muted)] flex items-center gap-1">
                          <Calendar size={11} />
                          {item.project.date}
                        </span>
                      </div>

                      <h3 className="text-xl font-black text-[var(--color-text-primary)] tracking-tight leading-snug mb-2">
                        {item.project.title}
                      </h3>

                      <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-4">
                        {item.project.longDescription || item.project.description}
                      </p>

                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {item.project.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getTagColor(
                              tech
                            )}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                        {item.project.github && (
                          <a
                            href={item.project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 px-3 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-opacity shadow-md"
                          >
                            <Github size={14} />
                            <span>Repository</span>
                          </a>
                        )}
                        {item.project.liveLink && (
                          <a
                            href={item.project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 border border-white/15 transition-colors"
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>

      {/* ━━━━━━━━━━━ 4. FLOATING HUD SIDE INSPECTION BAR (Active Project Detail) ━━━━━━━━━━━ */}
      {effectiveIndex !== null && (
        <aside className="absolute right-4 sm:right-8 top-24 bottom-24 w-80 sm:w-96 rounded-2xl bg-[#090d14]/90 border border-[var(--color-surface-border)] shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl p-6 z-40 hidden xl:flex flex-col justify-between pointer-events-auto">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--color-accent)] font-semibold flex items-center gap-1.5">
                <Sparkles size={12} />
                <span>ACTIVE WALL FRAME</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">
                {projects[effectiveIndex].date}
              </span>
            </div>

            <h3 className="text-xl font-black text-[var(--color-text-primary)] tracking-tight leading-snug">
              {projects[effectiveIndex].title}
            </h3>

            <div className="my-3 rounded-xl overflow-hidden border border-white/10 h-36 bg-black/40">
              <img
                src={projects[effectiveIndex].image}
                alt={projects[effectiveIndex].title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed mb-4 line-clamp-4">
              {projects[effectiveIndex].longDescription || projects[effectiveIndex].description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {projects[effectiveIndex].technologies.map((t, idx) => (
                <span key={idx} className={`px-2 py-0.5 rounded text-[10px] font-mono border ${getTagColor(t)}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4 border-t border-white/10">
            {projects[effectiveIndex].github && (
              <a
                href={projects[effectiveIndex].github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-xl bg-[var(--color-accent)] hover:opacity-90 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md"
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
            )}
            {projects[effectiveIndex].liveLink && (
              <a
                href={projects[effectiveIndex].liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 border border-white/15 transition-colors"
              >
                <ExternalLink size={13} />
                <span>Preview</span>
              </a>
            )}
          </div>
        </aside>
      )}

      {/* ━━━━━━━━━━━ 5. BOTTOM SPATIAL SCRUBBER & TELEMETRY CONTROLLER ━━━━━━━━━━━ */}
      <footer data-corridor-footer="true" className="absolute bottom-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 pointer-events-auto bg-gradient-to-t from-[#050608]/95 via-[#050608]/80 to-transparent backdrop-blur-md">
        <div className="max-w-5xl mx-auto flex flex-col gap-2.5">
          {/* Timeline Dots Navigation */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto py-1 scrollbar-none">
            {projects.map((proj, idx) => {
              const isCurrent = activeIndex === idx
              const isHovered = hoveredIndex === idx
              const isSideLeft = idx % 2 === 0
              return (
                <button
                  key={proj.id}
                  onClick={() => jumpToProject(idx)}
                  className={`flex-1 min-w-[20px] sm:min-w-[40px] py-2 px-1 rounded-lg flex flex-col items-center gap-1 transition-all ${
                    isCurrent || isHovered
                      ? 'bg-[var(--color-accent)]/20 border border-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent-glow)]'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                  title={`${proj.title} (${proj.date || 'N/A'})`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-transform ${
                      isCurrent
                        ? 'bg-[var(--color-accent)] scale-125 shadow-[0_0_8px_var(--color-accent-glow)]'
                        : isSideLeft
                        ? 'bg-red-400/50'
                        : 'bg-sky-400/50'
                    }`}
                  />
                  <span className="hidden sm:inline text-[9px] font-mono text-[var(--color-text-muted)] truncate max-w-[50px]">
                    {proj.date ? proj.date.split(' ')[0] : `#${idx + 1}`}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Telemetry info & Glide Helpers */}
          <div className="flex items-center justify-between text-xs font-mono text-[var(--color-text-muted)] border-t border-white/10 pt-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[var(--color-accent)] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                <span>
                  CORRIDOR DEPTH: {Math.round(currentDist)}px // BEND: {cameraNode.yawDeg.toFixed(1)}° LEFT
                </span>
              </span>
              <span className="hidden md:inline text-slate-500">·</span>
              <span className="hidden md:inline text-slate-400">
                FRAME {activeIndex + 1} OF {projects.length}:{' '}
                <strong className="text-[var(--color-text-primary)] font-bold">
                  {projects[activeIndex]?.title}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-[11px] text-slate-400">
                Scroll / Drag to glide · Hover frame to inspect
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setTargetDist((p) => Math.max(0, p - FRAME_SPACING))}
                  className="p-1.5 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-surface-border)] text-white"
                  title="Previous Frame"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={() => setTargetDist((p) => Math.min(TOTAL_DEPTH, p + FRAME_SPACING))}
                  className="p-1.5 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border border-[var(--color-surface-border)] text-white"
                  title="Next Frame"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
