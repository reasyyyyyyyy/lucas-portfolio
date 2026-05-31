'use client'
import { useProgress } from '@react-three/drei'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoadingScreen() {
  const { progress, active } = useProgress()
  const [show, setShow] = useState(true)

  useEffect(() => {
    if (!active && progress >= 99) {
      const t = setTimeout(() => setShow(false), 500)
      return () => clearTimeout(t)
    }
  }, [active, progress])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: 'var(--concrete-200)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: 'var(--ink-concrete)',
            textTransform: 'uppercase',
            marginBottom: '48px',
            lineHeight: 1,
          }}>
            LUCA BRIEL
          </div>

          {/* Progress bar */}
          <div style={{
            width: 'min(320px, 60vw)',
            height: '1px',
            background: 'rgba(43,43,38,0.2)',
            position: 'relative',
            marginBottom: '16px',
          }}>
            <div style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${progress}%`,
              background: 'var(--ink-concrete)',
              transition: 'width 0.3s ease',
            }} />
          </div>

          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            letterSpacing: '0.14em',
            color: 'var(--ink-concrete-mut)',
          }}>
            LOADING · {Math.round(progress)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
