import { useState, useEffect, useMemo } from 'react'
import { Snowfall } from 'falling-snow/react'
import SnowfallFallback from 'react-snowfall'
import { useSeason } from '@context/SeasonContext'
import { useTheme } from '@theme/ThemeContext'

export default function SeasonalAtmosphere() {
  const { season } = useSeason()
  const { mode } = useTheme()
  const [leafImages, setLeafImages] = useState<HTMLImageElement[]>([])
  const [petalImages, setPetalImages] = useState<HTMLImageElement[]>([])

  // Preload leaf images for autumn
  useEffect(() => {
    const urls = [
      '/images/particles/leaf-maple.svg',
      '/images/particles/leaf-oak.svg',
      '/images/particles/leaf-gold.svg',
    ]

    const loaded: HTMLImageElement[] = []
    let count = 0

    urls.forEach((url) => {
      const img = new Image()
      img.src = url
      img.onload = () => {
        loaded.push(img)
        count++
        if (count === urls.length) {
          setLeafImages([...loaded])
        }
      }
    })
  }, [])

  // Preload sakura petal images for spring
  useEffect(() => {
    const img = new Image()
    img.src = '/images/particles/petal-sakura.svg'
    img.onload = () => {
      setPetalImages([img])
    }
  }, [])

  const containerStyle = useMemo<React.CSSProperties>(
    () => ({
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 20,
      pointerEvents: 'none',
    }),
    []
  )

  // 1. Winter: Cinematic Dreamy Snowfall via 'falling-snow'
  if (season === 'winter') {
    return (
      <div style={containerStyle} aria-hidden="true">
        <Snowfall
          fullScreen
          count={85}
          flake="soft"
          speed={{ min: 0.8, max: 2.2 }}
          wind={{ min: -0.5, max: 1.2 }}
          opacity={{ min: 0.25, max: mode === 'light' ? 0.6 : 0.85 }}
          color={mode === 'light' ? '#790B13' : '#ffffff'}
          radius={{ min: 1, max: 3.5 }}
        />
      </div>
    )
  }

  // 2. Autumn: 3D falling & tumbling leaves
  if (season === 'autumn') {
    if (leafImages.length === 0) {
      return (
        <SnowfallFallback
          color={mode === 'light' ? '#790B13' : '#ff1e38'}
          snowflakeCount={30}
          radius={[2.5, 5]}
          speed={[1.0, 2.2]}
          wind={[-0.5, 1.8]}
          enable3DRotation={true}
          style={containerStyle}
        />
      )
    }

    return (
      <SnowfallFallback
        images={leafImages}
        enable3DRotation={true}
        snowflakeCount={32}
        radius={[12, 22]}
        speed={[1.0, 2.6]}
        wind={[-0.5, 2.0]}
        rotationSpeed={[-1.2, 1.2]}
        style={containerStyle}
      />
    )
  }

  // 3. Spring: Sakura petals
  if (season === 'spring') {
    if (petalImages.length === 0) {
      return (
        <SnowfallFallback
          color={mode === 'light' ? '#790B13' : '#f43f5e'}
          snowflakeCount={35}
          radius={[2, 4]}
          speed={[0.8, 2.0]}
          wind={[0.2, 1.8]}
          enable3DRotation={true}
          style={containerStyle}
        />
      )
    }

    return (
      <SnowfallFallback
        images={petalImages}
        enable3DRotation={true}
        snowflakeCount={35}
        radius={[10, 18]}
        speed={[0.8, 2.2]}
        wind={[0.2, 2.0]}
        rotationSpeed={[-1.0, 1.0]}
        style={containerStyle}
      />
    )
  }

  // 4. Summer: Ambient glowing fireflies
  return (
    <SnowfallFallback
      color={mode === 'light' ? '#790B13' : '#ff1e38'}
      snowflakeCount={35}
      radius={[1.0, 2.8]}
      speed={[0.2, 1.0]}
      wind={[-0.6, 0.6]}
      opacity={[0.2, 0.75]}
      style={containerStyle}
    />
  )
}
