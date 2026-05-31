'use client'
import { useEffect } from 'react'
import { useSceneStore } from './useSceneStore'

export function useKeyboardNav() {
  const { view, go } = useSceneStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      switch (e.key) {
        case 'Escape':
          if (view === 'work' || view === 'about' || view === 'contact') go('overhead')
          else if (view === 'overhead') go('entry')
          break
        case 'Enter':
          if (view === 'entry') go('overhead')
          break
        case '1':
          if (view === 'overhead') go('work')
          break
        case '2':
          if (view === 'overhead') go('about')
          break
        case '3':
          if (view === 'overhead') go('contact')
          break
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [view, go])
}
