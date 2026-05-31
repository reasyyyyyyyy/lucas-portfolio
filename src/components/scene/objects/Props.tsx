'use client'
import { useMemo } from 'react'
import * as THREE from 'three'
import { PROPS } from '@/lib/layout'

const RAYCAST_NONE = () => null

export function SceneProps() {
  const steelMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#9a9690',
    metalness: 0.75,
    roughness: 0.3,
  }), [])

  const woodMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#c8b48a',
    roughness: 0.85,
    metalness: 0,
  }), [])

  const graphiteMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2a2a28',
    roughness: 0.7,
    metalness: 0.1,
  }), [])

  return (
    <group>
      {/* Steel ruler */}
      <mesh
        position={PROPS.ruler.pos}
        rotation={[0, PROPS.ruler.rotY, 0]}
        castShadow
        raycast={RAYCAST_NONE}
        material={steelMat}
      >
        <boxGeometry args={[3.0, 0.018, 0.055]} />
      </mesh>

      {/* Pencil A */}
      <group position={PROPS.pencilA.pos} rotation={[0, PROPS.pencilA.rotY, 0]}>
        <mesh castShadow raycast={RAYCAST_NONE} material={woodMat}>
          <cylinderGeometry args={[0.018, 0.018, 0.65, 6]} />
        </mesh>
        <mesh position={[0, 0.34, 0]} castShadow raycast={RAYCAST_NONE} material={graphiteMat}>
          <cylinderGeometry args={[0, 0.018, 0.06, 6]} />
        </mesh>
      </group>

      {/* Pencil B */}
      <group position={PROPS.pencilB.pos} rotation={[0, PROPS.pencilB.rotY, 0]}>
        <mesh castShadow raycast={RAYCAST_NONE} material={woodMat}>
          <cylinderGeometry args={[0.018, 0.018, 0.62, 6]} />
        </mesh>
        <mesh position={[0, 0.325, 0]} castShadow raycast={RAYCAST_NONE} material={graphiteMat}>
          <cylinderGeometry args={[0, 0.018, 0.055, 6]} />
        </mesh>
      </group>

      {/* Scalpel — resting on concrete off the mat */}
      <group position={PROPS.scalpel.pos} rotation={[0, PROPS.scalpel.rotY, 0]}>
        <mesh castShadow raycast={RAYCAST_NONE} material={steelMat}>
          <cylinderGeometry args={[0.012, 0.016, 0.55, 8]} />
        </mesh>
        {/* Blade */}
        <mesh position={[0, 0.3, 0]} castShadow raycast={RAYCAST_NONE} material={steelMat}>
          <boxGeometry args={[0.008, 0.12, 0.04]} />
        </mesh>
      </group>
    </group>
  )
}
