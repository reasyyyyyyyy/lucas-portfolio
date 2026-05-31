'use client'
import { useEffect, useRef } from 'react'
import { useRaycastCursor } from '@/hooks/useRaycastCursor'

export function CrosshairCursor() {
  const { posRef, state } = useRaycastCursor()
  const dotRef   = useRef<HTMLDivElement>(null)
  const ringRef  = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf: number
    const update = () => {
      const { x, y } = posRef.current
      if (dotRef.current) {
        dotRef.current.style.transform  = `translate(${x - 3}px, ${y - 3}px)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${x - 16}px, ${y - 16}px)`
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate(${x + 20}px, ${y - 8}px)`
      }
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return () => cancelAnimationFrame(raf)
  }, [posRef])

  const ringSize    = state === 'interactive' ? 28 : 20
  const showDot     = state === 'interactive'
  const showEnter   = state === 'enter-mat'
  const ringOpacity = state === 'default' ? 0.55 : 0.9

  return (
    <>
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: `${ringSize * 2}px`,
          height: `${ringSize * 2}px`,
          borderRadius: '50%',
          border: '1.5px solid rgba(255,255,255,' + ringOpacity + ')',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 0.15s ease, height 0.15s ease, border-color 0.15s',
          willChange: 'transform',
        }}
      />
      {/* Center dot */}
      {showDot && (
        <div
          ref={dotRef}
          style={{
            position: 'fixed',
            top: 0, left: 0,
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#ffffff',
            pointerEvents: 'none',
            zIndex: 9999,
            willChange: 'transform',
          }}
        />
      )}
      {/* Enter label */}
      {showEnter && (
        <div
          ref={labelRef}
          style={{
            position: 'fixed',
            top: 0, left: 0,
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            letterSpacing: '0.16em',
            color: '#eef2e6',
            pointerEvents: 'none',
            zIndex: 9999,
            whiteSpace: 'nowrap',
            willChange: 'transform',
          }}
        >
          ENTER
        </div>
      )}
    </>
  )
}
