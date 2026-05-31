'use client'
import * as THREE from 'three'

export function createConcreteTextures(size = 1024) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const x = c.getContext('2d')!

  x.fillStyle = '#cac5b9'
  x.fillRect(0, 0, size, size)

  for (let i = 0; i < 9000; i++) {
    const px = Math.random() * size
    const py = Math.random() * size
    const r  = Math.random() * 2 + 0.4
    const dark = Math.random() < 0.45
    x.fillStyle = dark
      ? `rgba(90,84,74,${Math.random() * 0.18})`
      : `rgba(232,228,218,${Math.random() * 0.22})`
    x.beginPath()
    x.arc(px, py, r, 0, Math.PI * 2)
    x.fill()
  }

  for (let yy = 0; yy < size; yy += Math.random() * 120 + 80) {
    x.fillStyle = `rgba(96,90,79,${Math.random() * 0.05 + 0.02})`
    x.fillRect(0, yy, size, Math.random() * 2 + 1)
  }

  x.strokeStyle = 'rgba(96,90,79,0.12)'
  x.lineWidth = 1
  for (let k = 0; k < 3; k++) {
    x.beginPath()
    let cx = Math.random() * size
    let cy = Math.random() * size
    x.moveTo(cx, cy)
    for (let s = 0; s < 18; s++) {
      cx += (Math.random() - 0.5) * 60
      cy += (Math.random() - 0.3) * 40
      x.lineTo(cx, cy)
    }
    x.stroke()
  }

  const map = new THREE.CanvasTexture(c)
  map.wrapS = map.wrapT = THREE.RepeatWrapping
  map.repeat.set(3, 3)
  map.colorSpace = THREE.SRGBColorSpace
  return { map }
}

export function createMatGridTexture(w = 2048, h = 1434) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d')!
  const cell = w / 25
  x.clearRect(0, 0, w, h)

  const line = (x1: number, y1: number, x2: number, y2: number, a: number, lw: number) => {
    x.strokeStyle = `rgba(255,255,255,${a})`
    x.lineWidth = lw
    x.beginPath()
    x.moveTo(x1, y1)
    x.lineTo(x2, y2)
    x.stroke()
  }

  for (let i = 0; i <= 25; i++) {
    const px = i * cell
    line(px, 0, px, h, i % 5 === 0 ? 0.38 : 0.20, i % 5 === 0 ? 1.6 : 1)
  }
  const rows = Math.ceil(h / cell)
  for (let j = 0; j <= rows; j++) {
    const py = j * cell
    line(0, py, w, py, j % 5 === 0 ? 0.38 : 0.20, j % 5 === 0 ? 1.6 : 1)
  }

  const corners = [[0.05, 0.07], [0.95, 0.07], [0.05, 0.93], [0.95, 0.93]]
  corners.forEach(([cx, cy]) => {
    const px = cx * w, py = cy * h, L = 42
    line(px - L, py, px + L, py, 0.45, 1.6)
    line(px, py - L, px, py + L, 0.45, 1.6)
  })

  x.fillStyle = 'rgba(255,255,255,0.5)'
  x.font = `${Math.round(cell * 0.28)}px "IBM Plex Mono", monospace`
  x.textBaseline = 'top'
  for (let i = 1; i < 25; i++) {
    x.fillText(String(i), i * cell + 3, cell * 0.45)
  }

  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function createThumbnailTexture(slug: string, title: string, w = 512, h = 360) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const x = c.getContext('2d')!

  x.fillStyle = '#457b60'
  x.fillRect(0, 0, w, h)

  x.fillStyle = 'rgba(255,255,255,0.08)'
  for (let i = 0; i < w; i += 24) {
    x.fillRect(i, 0, 1, h)
  }
  for (let j = 0; j < h; j += 24) {
    x.fillRect(0, j, w, 1)
  }

  x.strokeStyle = 'rgba(255,255,255,0.35)'
  x.lineWidth = 1.5
  x.strokeRect(12, 12, w - 24, h - 24)

  x.fillStyle = '#eef2e6'
  const fs = Math.min(w * 0.07, 32)
  x.font = `700 ${fs}px "Barlow Condensed", sans-serif`
  x.textBaseline = 'middle'
  x.textAlign = 'center'
  x.fillText(title, w / 2, h / 2)

  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
