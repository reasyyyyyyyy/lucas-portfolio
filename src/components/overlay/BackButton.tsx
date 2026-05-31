'use client'
import { useSceneStore } from '@/hooks/useSceneStore'

export function BackButton() {
  const { go } = useSceneStore()

  return (
    <button
      onClick={() => go('overhead')}
      className="overlay-focus"
      style={{
        position: 'fixed',
        top: '2.5rem',
        left: '2.5rem',
        zIndex: 50,
        fontFamily: 'var(--font-mono), monospace',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.16em',
        color: '#eef2e6',
        background: 'transparent',
        border: '1px solid rgba(238,242,230,0.28)',
        padding: '8px 16px',
        cursor: 'none',
        transition: 'border-color 0.2s, color 0.2s',
      }}
      onMouseEnter={e => {
        ;(e.target as HTMLElement).style.borderColor = 'rgba(238,242,230,0.7)'
        ;(e.target as HTMLElement).style.color = '#ffffff'
      }}
      onMouseLeave={e => {
        ;(e.target as HTMLElement).style.borderColor = 'rgba(238,242,230,0.28)'
        ;(e.target as HTMLElement).style.color = '#eef2e6'
      }}
    >
      ← BACK TO MAT
    </button>
  )
}
