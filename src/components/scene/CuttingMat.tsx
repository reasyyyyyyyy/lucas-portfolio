'use client'
import { useMemo, useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { createMatGridTexture } from '@/lib/materials'
import { MAT, SCALE } from '@/lib/layout'
import { useSceneStore } from '@/hooks/useSceneStore'

export function CuttingMat() {
  const gridTex = useMemo(() => createMatGridTexture(2048, 1434), [])
  useEffect(() => () => { gridTex.dispose() }, [gridTex])

  const edgeRef = useRef<THREE.Mesh>(null!)
  const { view } = useSceneStore()

  // Rim glow animation in entry state
  useEffect(() => {
    if (!edgeRef.current) return
    const mat = edgeRef.current.material as THREE.MeshStandardMaterial
    let tween: gsap.core.Tween | null = null

    if (view === 'entry') {
      tween = gsap.to(mat, {
        emissiveIntensity: 0.6,
        duration: 1.2,
        yoyo: true,
        repeat: -1,
        ease: 'power1.inOut',
      })
    } else {
      gsap.killTweensOf(mat)
      gsap.to(mat, { emissiveIntensity: 0, duration: 0.5 })
    }

    return () => { if (tween) tween.kill() }
  }, [view])

  const { go } = useSceneStore()

  return (
    <group>
      {/* Dark edge band — slightly larger, z = 0.158 */}
      <mesh
        ref={edgeRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.158, 0]}
        receiveShadow
      >
        <planeGeometry args={[MAT.width + 0.08, MAT.depth + 0.08]} />
        <meshStandardMaterial
          color="#1f3d2e"
          roughness={0.88}
          emissive="#ffffff"
          emissiveIntensity={0}
        />
      </mesh>

      {/* Mat surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, SCALE.matTopY, 0]}
        receiveShadow
        onClick={() => { if (view === 'entry') go('overhead') }}
        onPointerEnter={() => { if (view === 'entry') document.body.style.cursor = 'none' }}
      >
        <planeGeometry args={[MAT.width, MAT.depth]} />
        <meshStandardMaterial
          color="#3a6b53"
          roughness={0.82}
          metalness={0}
        />
      </mesh>

      {/* Grid overlay — transparent plane 1mm above */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, SCALE.matTopY + 0.001, 0]}
        receiveShadow
      >
        <planeGeometry args={[MAT.width, MAT.depth]} />
        <meshBasicMaterial
          map={gridTex}
          transparent
          depthWrite={false}
          opacity={1}
        />
      </mesh>
    </group>
  )
}
