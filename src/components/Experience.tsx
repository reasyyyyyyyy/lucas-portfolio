'use client'
import { useEffect, useState } from 'react'
import { Scene } from './scene/Scene'
import { ContentLayer } from './overlay/ContentLayer'
import { EntryPrompt } from './overlay/EntryPrompt'
import { LoadingScreen } from './ui/LoadingScreen'
import { CrosshairCursor } from './ui/CrosshairCursor'
import { NoWebGL } from './ui/NoWebGL'
import { useKeyboardNav } from '@/hooks/useKeyboardNav'

function WebGLExperience() {
  useKeyboardNav()

  return (
    <div style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh' }}>
      <Scene />
      <LoadingScreen />
      <EntryPrompt />
      <ContentLayer />
      <CrosshairCursor />

      {/* Visually-hidden SEO block */}
      <div
        aria-hidden="false"
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0,0,0,0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        <h1>Luca Briel — Graphic Designer, Motion & 3D</h1>
        <p>Based in Zürich. Available for freelance work in motion, 3D, and brand identity.</p>
        <p>Contact: l_briel@bluewin.ch</p>
      </div>
    </div>
  )
}

export default function Experience() {
  const [webglOk, setWebglOk] = useState<boolean | null>(null)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const ok = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
      setWebglOk(ok)
    } catch {
      setWebglOk(false)
    }
  }, [])

  if (webglOk === null) return null
  if (!webglOk) return <NoWebGL />
  return <WebGLExperience />
}
