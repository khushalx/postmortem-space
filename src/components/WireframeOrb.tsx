'use client'

import { useEffect, useState, useRef } from 'react'
import * as THREE from 'three'

interface Props {
  size?: number
  mobileSize?: number
}

export default function WireframeOrb({ size = 340, mobileSize }: Props) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [renderSize, setRenderSize] = useState(size)

  useEffect(() => {
    const resolveSize = () => {
      if (mobileSize && window.innerWidth < 768) {
        setRenderSize(mobileSize)
        return
      }

      setRenderSize(size)
    }

    resolveSize()
    window.addEventListener('resize', resolveSize)

    return () => {
      window.removeEventListener('resize', resolveSize)
    }
  }, [mobileSize, size])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(renderSize, renderSize)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.z = 5

    const geo = new THREE.IcosahedronGeometry(2, 2)
    const edges = new THREE.EdgesGeometry(geo)
    const mat = new THREE.LineBasicMaterial({
      color: 0x3d7fff,
      transparent: true,
      opacity: 0.28,
    })
    const mesh = new THREE.LineSegments(edges, mat)
    scene.add(mesh)

    let frameId: number
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      mesh.rotation.y += 0.0025
      mesh.rotation.x += 0.0008
      mesh.position.y = Math.sin(Date.now() * 0.0007) * 0.1
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      renderer.dispose()
      geo.dispose()
      edges.dispose()
      mat.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [renderSize])

  return <div ref={mountRef} style={{ width: renderSize, height: renderSize }} aria-hidden="true" />
}
