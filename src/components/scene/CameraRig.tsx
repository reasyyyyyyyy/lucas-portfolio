'use client'
import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { CAMERA } from '@/lib/cameraPositions'
import { useSceneStore } from '@/hooks/useSceneStore'

export function CameraRig() {
  const { camera } = useThree()
  const targetRef = useRef(new THREE.Vector3(0, 0.1, -0.2))
  const { view, setAnimating } = useSceneStore()
  const prevView = useRef<string>('')

  useEffect(() => {
    const state = CAMERA[view]
    if (!state) return

    if (prevView.current === view) return
    prevView.current = view

    const [px, py, pz] = state.position
    const [tx, ty, tz] = state.target

    if (state.duration === 0) {
      camera.position.set(px, py, pz)
      targetRef.current.set(tx, ty, tz)
      ;(camera as THREE.PerspectiveCamera).fov = state.fov
      ;(camera as THREE.PerspectiveCamera).updateProjectionMatrix()
      setAnimating(false)
      return
    }

    gsap.killTweensOf(camera.position)
    gsap.killTweensOf(targetRef.current)
    gsap.killTweensOf(camera as THREE.PerspectiveCamera)

    const timeline = gsap.timeline({
      onComplete: () => setAnimating(false),
    })

    timeline.to(camera.position, {
      x: px, y: py, z: pz,
      duration: state.duration,
      ease: state.ease,
    }, 0)

    timeline.to(targetRef.current, {
      x: tx, y: ty, z: tz,
      duration: state.duration,
      ease: state.ease,
    }, 0)

    timeline.to(camera as THREE.PerspectiveCamera, {
      fov: state.fov,
      duration: state.duration,
      ease: state.ease,
      onUpdate: () => (camera as THREE.PerspectiveCamera).updateProjectionMatrix(),
    }, 0)
  }, [view, camera, setAnimating])

  useFrame(() => {
    camera.lookAt(targetRef.current)
  })

  return null
}
