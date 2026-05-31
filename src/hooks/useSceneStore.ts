'use client'
import { create } from 'zustand'
import type { ViewName } from '@/lib/cameraPositions'

type Store = {
  view:         ViewName
  prev:         ViewName | null
  isAnimating:  boolean
  hovered:      ViewName | null
  go:           (v: ViewName) => void
  setAnimating: (b: boolean) => void
  setHovered:   (v: ViewName | null) => void
}

const ALLOWED: Record<ViewName, ViewName[]> = {
  entry:   ['overhead'],
  overhead: ['work', 'about', 'contact', 'entry'],
  work:    ['overhead'],
  about:   ['overhead'],
  contact: ['overhead'],
}

export const useSceneStore = create<Store>((set, get) => ({
  view:        'entry',
  prev:        null,
  isAnimating: false,
  hovered:     null,

  go: (v) => {
    const s = get()
    if (s.isAnimating) return
    if (!ALLOWED[s.view].includes(v)) return
    set({ prev: s.view, view: v, isAnimating: true })
  },

  setAnimating: (b) => set({ isAnimating: b }),
  setHovered:   (v) => set({ hovered: v }),
}))
