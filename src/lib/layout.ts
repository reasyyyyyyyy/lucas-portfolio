export const SCALE = {
  matTopY: 0.16,
  objectY: 0.165,
} as const

export const MAT = {
  width: 5.0,
  depth: 3.5,
  center: [0, SCALE.matTopY, 0] as [number, number, number],
} as const

export const OBJECTS = {
  work: {
    pos: [-1.55, SCALE.objectY, -0.35] as [number, number, number],
    rotY: 0.06,
    label: 'WORK',
  },
  about: {
    pos: [1.15, SCALE.objectY, 0.15] as [number, number, number],
    rotY: -0.04,
    label: 'ABOUT',
  },
  contact: {
    pos: [1.75, SCALE.objectY, -0.80] as [number, number, number],
    rotY: 0.18,
    label: 'CONTACT',
  },
} as const

export const PROPS = {
  ruler:   { pos: [0.0,  SCALE.objectY, 1.05] as [number, number, number], rotY: -0.05 },
  pencilA: { pos: [1.9,  SCALE.objectY, 0.95] as [number, number, number], rotY: 0.9 },
  pencilB: { pos: [2.05, SCALE.objectY, 1.05] as [number, number, number], rotY: 1.0 },
  scalpel: { pos: [-2.2, 0.155, 0.7]          as [number, number, number], rotY: -0.5 },
} as const
