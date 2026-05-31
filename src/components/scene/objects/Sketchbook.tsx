'use client'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { useSceneStore } from '@/hooks/useSceneStore'
import { OBJECTS } from '@/lib/layout'

export function Sketchbook() {
  const pivotRef = useRef<THREE.Group>(null!)
  const coverRef = useRef<THREE.Mesh>(null!)
  const { go, setHovered, view } = useSceneStore()
  const data = OBJECTS.about

  const coverMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#162c22',
    roughness: 0.85,
    metalness: 0,
  }), [])

  const pageMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e8e4d8',
    roughness: 0.9,
    metalness: 0,
  }), [])

  const handlePointerOver = () => {
    if (view !== 'overhead') return
    setHovered('about')
    gsap.to(pivotRef.current.rotation, {
      z: -0.21,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
    gsap.to(pivotRef.current.position, {
      y: 0.025,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }

  const handlePointerOut = () => {
    setHovered(null)
    gsap.to(pivotRef.current.rotation, {
      z: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      overwrite: 'auto',
    })
    gsap.to(pivotRef.current.position, {
      y: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      overwrite: 'auto',
    })
  }

  return (
    <group
      position={data.pos}
      rotation={[0, data.rotY, 0]}
      onClick={() => { if (view === 'overhead') go('about') }}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Page block */}
      <mesh position={[0, 0.025, 0]} castShadow material={pageMat}>
        <boxGeometry args={[0.74, 0.048, 0.98]} />
      </mesh>
      {/* Cover — pivot from spine (left edge = -0.37) */}
      <group ref={pivotRef} position={[-0.37, 0, 0]}>
        <mesh ref={coverRef} position={[0.37, 0.05, 0]} castShadow material={coverMat}>
          <boxGeometry args={[0.78, 0.012, 1.02]} />
        </mesh>
      </group>
      {/* Spine strip */}
      <mesh position={[-0.37, 0.05, 0]} castShadow>
        <boxGeometry args={[0.025, 0.065, 1.02]} />
        <meshStandardMaterial color="#0f2018" roughness={0.9} />
      </mesh>
      {/* Elastic band */}
      <mesh position={[0.08, 0.065, 0]} rotation={[Math.PI / 2, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.008, 1.05, 6]} />
        <meshStandardMaterial color="#2a4f3d" roughness={0.7} />
      </mesh>
    </group>
  )
}
