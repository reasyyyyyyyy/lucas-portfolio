export type CameraState = {
  position: [number, number, number]
  target:   [number, number, number]
  fov:      number
  duration: number
  ease:     string
}

export const CAMERA: Record<string, CameraState> = {
  entry: {
    position: [0, 4.4, 7.0], target: [0, 0.1, -0.2],
    fov: 50, duration: 0, ease: 'none',
  },
  overhead: {
    position: [0, 9.6, 1.2], target: [0, 0.16, 0],
    fov: 42, duration: 1.8, ease: 'power2.inOut',
  },
  work: {
    position: [-1.55, 2.4, 0.9], target: [-1.55, 0.16, -0.35],
    fov: 36, duration: 1.2, ease: 'power3.inOut',
  },
  about: {
    position: [1.15, 2.3, 1.0], target: [1.15, 0.16, 0.15],
    fov: 36, duration: 1.2, ease: 'power3.inOut',
  },
  contact: {
    position: [1.75, 2.2, 0.2], target: [1.75, 0.16, -0.80],
    fov: 38, duration: 1.2, ease: 'power3.inOut',
  },
}

export type ViewName = keyof typeof CAMERA
