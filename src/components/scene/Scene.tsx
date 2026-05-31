'use client'
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { CameraRig } from './CameraRig'
import { Lighting } from './Lighting'
import { Concrete } from './Concrete'
import { Table } from './Table'
import { CuttingMat } from './CuttingMat'
import { MatObjects } from './MatObjects'
import { ObjectLabels } from './ObjectLabels'
import { Effects } from './Effects'
import { useSceneStore } from '@/hooks/useSceneStore'

export function Scene() {
  const { view } = useSceneStore()
  const isContentOpen = view === 'work' || view === 'about' || view === 'contact'

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{ position: [0, 4.4, 7.0], fov: 50, near: 0.01, far: 100 }}
      frameloop={isContentOpen ? 'demand' : 'always'}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.1
      }}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%' }}
    >
      <Suspense fallback={null}>
        <CameraRig />
        <Lighting />
        <Concrete />
        <Table />
        <CuttingMat />
        <MatObjects />
        <ObjectLabels />
        <Effects />
      </Suspense>
    </Canvas>
  )
}
