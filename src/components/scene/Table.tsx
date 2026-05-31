'use client'
import { useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { createConcreteTextures } from '@/lib/materials'

export function Table() {
  const { map } = useMemo(() => createConcreteTextures(512), [])
  useEffect(() => () => { map.dispose() }, [map])

  const legMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#8a8276',
    metalness: 0.7,
    roughness: 0.35,
  }), [])
  useEffect(() => () => { legMaterial.dispose() }, [legMaterial])

  const legPositions: [number, number, number][] = [
    [-3.8, -1.0, 2.8],
    [ 3.8, -1.0, 2.8],
    [-3.8, -1.0, -2.8],
    [ 3.8, -1.0, -2.8],
  ]

  return (
    <group>
      {/* Tabletop */}
      <mesh position={[0, 0.075, 0]} receiveShadow castShadow>
        <boxGeometry args={[9, 0.15, 7]} />
        <meshStandardMaterial map={map} roughness={0.92} metalness={0} color="#d0cbbf" />
      </mesh>
      {/* Legs */}
      {legPositions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow material={legMaterial}>
          <cylinderGeometry args={[0.06, 0.07, 2.0, 8]} />
        </mesh>
      ))}
    </group>
  )
}
