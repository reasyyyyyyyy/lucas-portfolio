'use client'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { useSceneStore } from '@/hooks/useSceneStore'
import { OBJECTS } from '@/lib/layout'

export function NoteCard() {
  const foldRef = useRef<THREE.Group>(null!)
  const groupRef = useRef<THREE.Group>(null!)
  const { go, setHovered, view } = useSceneStore()
  const data = OBJECTS.contact

  const cardMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#eef2e6',
    roughness: 0.78,
    metalness: 0,
  }), [])

  const handlePointerOver = () => {
    if (view !== 'overhead') return
    setHovered('contact')
    gsap.to(foldRef.current.rotation, {
      x: -0.35,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
    gsap.to(groupRef.current.position, {
      y: 0.003,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handlePointerOut = () => {
    setHovered(null)
    gsap.to(foldRef.current.rotation, {
      x: -0.12,
      duration: 0.3,
      ease: 'power2.inOut',
      overwrite: 'auto',
    })
    gsap.to(groupRef.current.position, {
      y: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      overwrite: 'auto',
    })
  }

  return (
    <group
      ref={groupRef}
      position={data.pos}
      rotation={[0, data.rotY, 0]}
      onClick={() => { if (view === 'overhead') go('contact') }}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Bottom half of card */}
      <mesh position={[0, 0.004, 0.18]} castShadow material={cardMat}>
        <boxGeometry args={[0.72, 0.008, 0.36]} />
      </mesh>
      {/* Top half — folds upward */}
      <group ref={foldRef} position={[0, 0.004, 0]} rotation={[-0.12, 0, 0]}>
        <mesh position={[0, 0, -0.18]} castShadow material={cardMat}>
          <boxGeometry args={[0.72, 0.008, 0.36]} />
        </mesh>
      </group>
    </group>
  )
}
