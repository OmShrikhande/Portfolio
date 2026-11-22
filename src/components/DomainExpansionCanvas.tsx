import React, { useEffect, useRef } from 'react'

interface DomainExpansionCanvasProps {
  className?: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
  decay: number
  angle: number
  speed: number
  distance: number
}

interface Slash {
  x1: number
  y1: number
  x2: number
  y2: number
  alpha: number
  width: number
  color: string
  life: number
}

interface Shockwave {
  radius: number
  maxRadius: number
  alpha: number
  speed: number
  color: string
  width: number
}

export default function DomainExpansionCanvas({ className = '' }: DomainExpansionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0
    let centerX = 0
    let centerY = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth
      height = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
      centerX = width / 2
      centerY = height / 2
    }

    resize()
    window.addEventListener('resize', resize)

    // Cosmic Infinite Void Particles (Cyan & Electric Blue)
    const voidParticles: Particle[] = []
    const particleCount = 75
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const distance = 40 + Math.random() * 260
      voidParticles.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        radius: 1.2 + Math.random() * 2.2,
        color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(99, 102, 241, ',
        alpha: 0.3 + Math.random() * 0.7,
        decay: 0.005 + Math.random() * 0.01,
        angle,
        speed: 0.008 + Math.random() * 0.015,
        distance,
      })
    }

    // Sukuna Cursed Embers (Crimson & Fiery Rose)
    const cursedEmbers: Particle[] = []
    const emberCount = 55
    for (let i = 0; i < emberCount; i++) {
      cursedEmbers.push({
        x: centerX + (Math.random() * 240),
        y: centerY + (Math.random() - 0.5) * 300,
        vx: (Math.random() - 0.3) * 1.5,
        vy: -(0.8 + Math.random() * 2.2),
        radius: 1.5 + Math.random() * 2.8,
        color: Math.random() > 0.3 ? 'rgba(244, 63, 94, ' : 'rgba(190, 18, 60, ',
        alpha: 0.2 + Math.random() * 0.8,
        decay: 0.008 + Math.random() * 0.015,
        angle: 0,
        speed: 0,
        distance: 0,
      })
    }

    // Sukuna Cleave/Dismantle Slashes (捌 & 解)
    const slashes: Slash[] = []
    let lastSlashTime = 0

    // Domain Expansion Shockwave Rings
    const shockwaves: Shockwave[] = []
    let lastShockwaveTime = 0

    let rotationAngle = 0
    let time = 0

    const render = () => {
      time += 0.016
      rotationAngle += 0.006

      // Soft clear with slight fade for atmospheric motion trails
      ctx.clearRect(0, 0, width, height)

      // ━━━━━━━━━━━ 1. GOJO'S INFINITE VOID SINGULARITY (LEFT/CENTER) ━━━━━━━━━━━
      // Gravitational Singularity Core
      const corePulse = Math.sin(time * 3) * 6
      const gradient = ctx.createRadialGradient(
        centerX - 80,
        centerY,
        10,
        centerX - 80,
        centerY,
        220 + corePulse
      )
      gradient.addColorStop(0, 'rgba(56, 189, 248, 0.28)')
      gradient.addColorStop(0.35, 'rgba(99, 102, 241, 0.16)')
      gradient.addColorStop(0.7, 'rgba(147, 51, 234, 0.08)')
      gradient.addColorStop(1, 'rgba(56, 189, 248, 0)')

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(centerX - 80, centerY, 220 + corePulse, 0, Math.PI * 2)
      ctx.fill()

      // ━━━━━━━━━━━ 2. SUKUNA'S MALEVOLENT SHRINE AURA (RIGHT/CENTER) ━━━━━━━━━━━
      const sukunaGradient = ctx.createRadialGradient(
        centerX + 80,
        centerY,
        10,
        centerX + 80,
        centerY,
        220 + corePulse
      )
      sukunaGradient.addColorStop(0, 'rgba(244, 63, 94, 0.32)')
      sukunaGradient.addColorStop(0.4, 'rgba(190, 18, 60, 0.18)')
      sukunaGradient.addColorStop(0.75, 'rgba(121, 11, 19, 0.09)')
      sukunaGradient.addColorStop(1, 'rgba(244, 63, 94, 0)')

      ctx.fillStyle = sukunaGradient
      ctx.beginPath()
      ctx.arc(centerX + 80, centerY, 220 + corePulse, 0, Math.PI * 2)
      ctx.fill()

      // ━━━━━━━━━━━ 3. EXPANDING DOMAIN BARRIER SHOCKWAVES ━━━━━━━━━━━
      if (Date.now() - lastShockwaveTime > 1400) {
        lastShockwaveTime = Date.now()
        // Alternating Cyan / Crimson shockwaves
        const isCyan = shockwaves.length % 2 === 0
        shockwaves.push({
          radius: 20,
          maxRadius: Math.min(width, height) * 0.45,
          alpha: 0.8,
          speed: 2.2,
          color: isCyan ? 'rgba(56, 189, 248, ' : 'rgba(244, 63, 94, ',
          width: isCyan ? 2.5 : 2,
        })
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i]
        sw.radius += sw.speed
        sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius)

        ctx.strokeStyle = `${sw.color}${sw.alpha * 0.6})`
        ctx.lineWidth = sw.width
        ctx.beginPath()
        ctx.arc(centerX, centerY, sw.radius, 0, Math.PI * 2)
        ctx.stroke()

        if (sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1)
        }
      }

      // ━━━━━━━━━━━ 4. CELESTIAL SACRED GEOMETRY ORBIT RINGS (INFINITE VOID) ━━━━━━━━━━━
      ctx.save()
      ctx.translate(centerX, centerY)

      // Ring 1 (Clockwise)
      ctx.rotate(rotationAngle)
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.28)'
      ctx.lineWidth = 1.2
      ctx.setLineDash([12, 18])
      ctx.beginPath()
      ctx.arc(0, 0, 140, 0, Math.PI * 2)
      ctx.stroke()

      // Orbiting Six Eyes Spheres on Ring 1
      for (let a = 0; a < 3; a++) {
        const orbAngle = (a * (Math.PI * 2)) / 3
        const ox = Math.cos(orbAngle) * 140
        const oy = Math.sin(orbAngle) * 140
        ctx.fillStyle = 'rgba(56, 189, 248, 0.7)'
        ctx.beginPath()
        ctx.arc(ox, oy, 3.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Ring 2 (Counter-Clockwise)
      ctx.rotate(-rotationAngle * 2.2)
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)'
      ctx.lineWidth = 1
      ctx.setLineDash([20, 26])
      ctx.beginPath()
      ctx.arc(0, 0, 190, 0, Math.PI * 2)
      ctx.stroke()

      // Shrine Spikes on Ring 2
      for (let s = 0; s < 4; s++) {
        const spikeAngle = (s * (Math.PI * 2)) / 4
        const sx = Math.cos(spikeAngle) * 190
        const sy = Math.sin(spikeAngle) * 190
        ctx.fillStyle = 'rgba(225, 29, 72, 0.85)'
        ctx.beginPath()
        ctx.arc(sx, sy, 3, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.setLineDash([])
      ctx.restore()

      // ━━━━━━━━━━━ 5. DYNAMIC SUKUNA CLEAVES (DISMANTLE / 捌 & 解) ━━━━━━━━━━━
      if (Date.now() - lastSlashTime > 1800) {
        lastSlashTime = Date.now()
        // Random cutting angle across Sukuna's domain
        const angle = -0.4 + (Math.random() - 0.5) * 1.2
        const len = 160 + Math.random() * 200
        const startX = centerX + 40 + (Math.random() - 0.5) * 160
        const startY = centerY + (Math.random() - 0.5) * 200
        slashes.push({
          x1: startX - (Math.cos(angle) * len) / 2,
          y1: startY - (Math.sin(angle) * len) / 2,
          x2: startX + (Math.cos(angle) * len) / 2,
          y2: startY + (Math.sin(angle) * len) / 2,
          alpha: 1,
          width: 2.5 + Math.random() * 2,
          color: 'rgba(255, 30, 56, ',
          life: 1,
        })
      }

      for (let i = slashes.length - 1; i >= 0; i--) {
        const slash = slashes[i]
        slash.life -= 0.025
        slash.alpha = Math.max(0, slash.life)

        // Brilliant fiery cleave stroke
        ctx.strokeStyle = `${slash.color}${slash.alpha})`
        ctx.lineWidth = slash.width * slash.alpha
        ctx.shadowColor = 'rgba(255, 30, 56, 0.8)'
        ctx.shadowBlur = 12
        ctx.beginPath()
        ctx.moveTo(slash.x1, slash.y1)
        ctx.lineTo(slash.x2, slash.y2)
        ctx.stroke()
        ctx.shadowBlur = 0

        if (slash.life <= 0) {
          slashes.splice(i, 1)
        }
      }

      // ━━━━━━━━━━━ 6. SWIRLING INFINITE INFORMATION PARTICLES (GOJO) ━━━━━━━━━━━
      for (let i = 0; i < voidParticles.length; i++) {
        const p = voidParticles[i]
        p.angle += p.speed
        p.distance += Math.sin(time + i) * 0.4

        const px = centerX - 60 + Math.cos(p.angle) * p.distance
        const py = centerY + Math.sin(p.angle) * (p.distance * 0.75)

        ctx.fillStyle = `${p.color}${p.alpha * 0.75})`
        ctx.beginPath()
        ctx.arc(px, py, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // ━━━━━━━━━━━ 7. ASCENDING CURSED EMBERS (SUKUNA) ━━━━━━━━━━━
      for (let i = 0; i < cursedEmbers.length; i++) {
        const ember = cursedEmbers[i]
        ember.x += ember.vx + Math.sin(time * 2 + i) * 0.3
        ember.y += ember.vy

        // Reset ember if out of bounds
        if (ember.y < centerY - 250 || ember.y > centerY + 250) {
          ember.y = centerY + 180 + Math.random() * 50
          ember.x = centerX + 40 + Math.random() * 200
        }

        ctx.fillStyle = `${ember.color}${ember.alpha * 0.7})`
        ctx.beginPath()
        ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // ━━━━━━━━━━━ 8. CLASH LIGHTNING ARCS IN CENTER ━━━━━━━━━━━
      if (Math.random() < 0.25) {
        ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(56, 189, 248, 0.6)' : 'rgba(244, 63, 94, 0.6)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        let lx = centerX
        let ly = centerY - 100
        ctx.moveTo(lx, ly)
        for (let step = 0; step < 5; step++) {
          lx += (Math.random() - 0.5) * 22
          ly += 40
          ctx.lineTo(lx, ly)
        }
        ctx.stroke()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  )
}
