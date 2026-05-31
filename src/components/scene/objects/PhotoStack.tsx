'use client'
import { useRef, useMemo, useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { useSceneStore } from '@/hooks/useSceneStore'
import { OBJECTS } from '@/lib/layout'
import { createThumbnailTexture } from '@/lib/materials'

const PRINTS = [
  { rotY: 0.03,  x: 0,     z: 0 },
  { rotY: -0.08, x: 0.006, z: 0.004 },
  { rotY: 0.12,  x: -0.005, z: 0.002 },
  { rotY: -0.04, x: 0.003, z: -0.005 },
]

export function PhotoStack() {
  const groupRef = useRef<THREE.Group>(null!)
  const printRefs = useRef<THREE.Mesh[]>([])
  const { go, setHovered, view } = useSceneStore()
  const data = OBJECTS.work

  const thumbTex = useMemo(() => createThumbnailTexture('kinetic-type', 'KINETIC TYPE'), [])
  useEffect(() => () => { thumbTex.dispose() }, [thumbTex])

  const hovered = useRef(false)

  const handlePointerOver = () => {
    if (view !== 'overhead') return
    setHovered('work')
    hovered.current = true
    PRINTS.forEach((p, i) => {
      const mesh = printRefs.current[i]
      if (!mesh) return
      gsap.to(mesh.rotation, {
        y: p.rotY + (i - 1.5) * 0.18,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      })
      gsap.to(mesh.position, {
        x: p.x + (i - 1.5) * 0.08,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }

  const handlePointerOut = () => {
    setHovered(null)
    hovered.current = false
    PRINTS.forEach((p, i) => {
      const mesh = printRefs.current[i]
      if (!mesh) return
      gsap.to(mesh.rotation, { y: p.rotY, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' })
      gsap.to(mesh.position, { x: p.x, z: p.z, duration: 0.3, ease: 'power2.inOut', overwrite: 'auto' })
    })
  }

  return (
    <group
      ref={groupRef}
      position={data.pos}
      rotation={[0, data.rotY, 0]}
      onClick={() => { if (view === 'overhead') go('work') }}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {PRINTS.map((p, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) printRefs.current[i] = el }}
          position={[p.x, i * 0.013, p.z]}
          rotation={[0, p.rotY, 0]}
          castShadow
        >
          <boxGeometry args={[0.95, 0.012, 0.68]} />
          <meshStandardMaterial
            color={i === PRINTS.length - 1 ? '#eef2e6' : '#d8d3c8'}
            map={i === PRINTS.length - 1 ? thumbTex : undefined}
            roughness={0.65}
            metalness={0}
          />
        </mesh>
      ))}
      {/* White border on top print */}
      <mesh position={[0, PRINTS.length * 0.013 + 0.007, 0]} castShadow>
        <boxGeometry args={[0.97, 0.003, 0.70]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} />
      </mesh>
    </group>
  )
}
