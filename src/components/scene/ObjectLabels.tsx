'use client'
import { Html } from '@react-three/drei'
import { useSceneStore } from '@/hooks/useSceneStore'
import { OBJECTS } from '@/lib/layout'

const LABEL_ITEMS = [
  { key: 'work'    as const, label: 'WORK',    hint: '01' },
  { key: 'about'   as const, label: 'ABOUT',   hint: '02' },
  { key: 'contact' as const, label: 'CONTACT', hint: '03' },
]

export function ObjectLabels() {
  const { view, hovered } = useSceneStore()

  if (view !== 'overhead') return null

  return (
    <>
      {LABEL_ITEMS.map(({ key, label, hint }) => {
        const obj = OBJECTS[key]
        const isHovered = hovered === key
        const [x, y, z] = obj.pos

        return (
          <Html
            key={key}
            position={[x, y + 0.38, z]}
            center
            style={{ pointerEvents: 'none' }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.12em',
                color: isHovered ? '#ffffff' : '#eef2e6',
                whiteSpace: 'nowrap',
                userSelect: 'none',
                transition: 'color 0.2s, transform 0.2s',
                transform: isHovered ? 'translateY(-3px)' : 'none',
                textAlign: 'center',
                lineHeight: 1.4,
                textShadow: '0 1px 4px rgba(0,0,0,0.6)',
              }}
            >
              <div style={{ fontSize: '9px', color: '#8fae93', marginBottom: '2px' }}>
                [{hint}]
              </div>
              {label}
            </div>
          </Html>
        )
      })}
    </>
  )
}
