'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSceneStore } from '@/hooks/useSceneStore'

export function EntryPrompt() {
  const { view } = useSceneStore()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (view !== 'entry') { setVisible(false); return }
    const t = setTimeout(() => setVisible(true), 1400)
    return () => clearTimeout(t)
  }, [view])

  const reducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

  return (
    <AnimatePresence>
      {visible && view === 'entry' && (
        <motion.div
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="px-5 py-2.5 rounded-sm"
            style={{
              background: 'rgba(22,44,34,0.75)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(4px)',
            }}
          >
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: '#eef2e6', letterSpacing: '0.18em' }}
            >
              <BracketPulse reducedMotion={reducedMotion}>[ CLICK THE MAT TO ENTER ]</BracketPulse>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function BracketPulse({
  children,
  reducedMotion,
}: {
  children: string
  reducedMotion: boolean
}) {
  const [bright, setBright] = useState(true)

  useEffect(() => {
    if (reducedMotion) return
    const id = setInterval(() => setBright(b => !b), 800)
    return () => clearInterval(id)
  }, [reducedMotion])

  const text = children
  const openBracket = text.slice(0, 2)
  const closeBracket = text.slice(-2)
  const inner = text.slice(2, -2)

  return (
    <>
      <span style={{
        opacity: bright ? 1 : 0.4,
        transition: 'opacity 0.4s',
        color: '#ffffff',
      }}>
        {openBracket}
      </span>
      {inner}
      <span style={{
        opacity: bright ? 1 : 0.4,
        transition: 'opacity 0.4s',
        color: '#ffffff',
      }}>
        {closeBracket}
      </span>
    </>
  )
}
