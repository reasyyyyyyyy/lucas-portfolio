'use client'
import { EffectComposer, Bloom, Vignette, SSAO } from '@react-three/postprocessing'

export function Effects() {
  return (
    <EffectComposer multisampling={4} enableNormalPass>
      <Bloom
        intensity={0.5}
        luminanceThreshold={0.78}
        luminanceSmoothing={0.18}
        mipmapBlur
      />
      {/* @ts-expect-error color accepts string at runtime via THREE.Color constructor */}
      <SSAO radius={0.18} intensity={18} luminanceInfluence={0.4} color={"#162c22" as any} />
      <Vignette eskil={false} offset={0.28} darkness={0.5} />
    </EffectComposer>
  )
}
