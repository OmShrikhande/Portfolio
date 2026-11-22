import React, { useMemo } from 'react'

export default function StarfieldCanvas() {
  // Generate 180 deterministic stars once
  const stars = useMemo(() => {
    const list = []
    for (let i = 0; i < 180; i++) {
      const cx = (i * 37) % 100
      const cy = (i * 59) % 100
      const r = 0.5 + ((i * 13) % 10) * 0.1
      const opacity = 0.03 + ((i * 17) % 15) * 0.01
      const isTwinkle = i % 7 === 0
      const animDelay = ((i * 23) % 50) * 0.1
      const animDuration = 4 + ((i * 11) % 5)

      list.push({ id: i, cx, cy, r, opacity, isTwinkle, animDelay, animDuration })
    }
    return list
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <svg className="w-full h-full opacity-70" xmlns="http://www.w3.org/2000/svg">
        {stars.map((s) => (
          <circle
            key={s.id}
            cx={`${s.cx}%`}
            cy={`${s.cy}%`}
            r={s.r}
            fill="#ffffff"
            style={{
              opacity: s.opacity,
              animation: s.isTwinkle
                ? `twinkle ${s.animDuration}s ease-in-out infinite ${s.animDelay}s`
                : undefined,
            }}
          />
        ))}
      </svg>
    </div>
  )
}
