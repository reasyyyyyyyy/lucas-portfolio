'use client'
import { useEffect, useRef } from 'react'
import { useSceneStore } from './useSceneStore'

export type CursorState = 'default' | 'interactive' | 'enter-mat'

export function useRaycastCursor() {
  const posRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 })
  const { view, hovered } = useSceneStore()

  useEffect(() => {
    const move = (e: PointerEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const state: CursorState =
    hovered !== null          ? 'interactive' :
    view === 'entry'          ? 'enter-mat'   :
    'default'

  return { posRef, state }
}
