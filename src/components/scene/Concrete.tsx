'use client'
import { useMemo, useEffect } from 'react'
import * as THREE from 'three'
import { createConcreteTextures } from '@/lib/materials'

export function Concrete() {
  const { map } = useMemo(() => createConcreteTextures(1024), [])

  useEffect(() => () => { map.dispose() }, [map])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial
        map={map}
        roughness={0.95}
        metalness={0}
        color="#d8d3c8"
      />
    </mesh>
  )
}
