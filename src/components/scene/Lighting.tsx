'use client'
import { ContactShadows, Environment } from '@react-three/drei'

export function Lighting() {
  return (
    <>
      {/* Key: warm overhead soft box */}
      <directionalLight
        position={[3, 8, 4]}
        intensity={2.2}
        color="#fff6e8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      {/* Fill: cool sky bounce */}
      <directionalLight position={[-5, 3, -4]} intensity={0.7} color="#cdd9e6" />
      {/* Ambient: keeps the whole slab bright */}
      <ambientLight intensity={0.55} color="#f2efe8" />
      {/* Soft IBL */}
      <Environment preset="city" environmentIntensity={0.25} />
      {/* Soft contact shadow under mat — warm grey, not black */}
      <ContactShadows
        position={[0, 0.151, 0]}
        scale={9}
        blur={2.4}
        far={4}
        opacity={0.35}
        color="#605a4f"
      />
    </>
  )
}
