'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useSceneStore } from '@/hooks/useSceneStore'
import { BackButton } from './BackButton'
import { WorkContent } from './sections/WorkContent'
import { AboutContent } from './sections/AboutContent'
import { ContactContent } from './sections/ContactContent'

const CONTENT_VIEWS = ['work', 'about', 'contact'] as const

export function ContentLayer() {
  const { view, isAnimating } = useSceneStore()
  const showContent = !isAnimating && (CONTENT_VIEWS as readonly string[]).includes(view)

  return (
    <AnimatePresence>
      {showContent && (
        <motion.div
          key={view}
          className="fixed inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(22,44,34,0.88)', backdropFilter: 'blur(3px)' }}
          />
          {/* Scroll container */}
          <div
            className="relative z-10 h-full overflow-y-auto overlay-scroll"
            style={{ paddingLeft: 'clamp(3rem, 8vw, 8rem)', paddingRight: 'clamp(3rem, 8vw, 8rem)', paddingTop: '7rem', paddingBottom: '5rem' }}
          >
            <BackButton />
            {view === 'work'    && <WorkContent />}
            {view === 'about'   && <AboutContent />}
            {view === 'contact' && <ContactContent />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
