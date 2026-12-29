'use client'

import { useEffect, useRef } from 'react'

type Three = typeof import('three')
type GlobeData = typeof import('./globeData')

const DESKTOP = '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'
const CAMERA_Z = 1600
const RAD = Math.PI / 180

/*
  The 3D hero: a greyscale globe drawn like a circuit board. Land is a grid of
  square pads, the countries where the app is in use glow, and traces routed
  along lines of latitude and longitude join them, each carrying a pulse. The
  feature labels orbit it on two tilted rings.

  three.js draws only what sits BEHIND the QR code. The QR code and the labels
  stay ordinary HTML (the labels are moved each frame to follow the rings), so
  the code scans and the text is crisp and readable by screen readers.

  It is an enhancement: three.js loads after first paint, on desktop only, and
  never with reduced motion. Until then (or if WebGL is missing) the CSS orbit
  in home.css is what shows.
*/
function start(
  THREE: Three,
  { LAND, USERS, QR }: GlobeData,
  canvas: HTMLCanvasElement,
  orbit: HTMLElement,
) {
  let renderer: import('three').WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  } catch {
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 10, 4000)
  camera.position.z = CAMERA_Z
  const world = new THREE.Group()
  scene.add(world)
  scene.add(new THREE.AmbientLight(0xffffff, 2.6))
  const sun = new THREE.DirectionalLight(0xffffff, 0.9)
  sun.position.set(-1, 1.2, 1.5)
  scene.add(sun)

  const size = (orbit.clientHeight - 40) / 2
  const globeRadius = size * 0.8

  // A point on the unit globe.
  function at(lon: number, lat: number, radius = 1) {
    const phi = (90 - lat) * RAD
    const theta = (lon + 180) * RAD
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    )
  }

  const axis = new THREE.Group()
  axis.rotation.z = 0.2
  axis.scale.setScalar(globeRadius)
  world.add(axis)
  const globe = new THREE.Group()
  axis.add(globe)

  // The body of the globe, which also hides everything on its far side.
  const bodyMaterial = new THREE.MeshLambertMaterial()
  globe.add(
    new THREE.Mesh(new THREE.SphereGeometry(0.99, 64, 64), bodyMaterial),
  )

  // Land: square pads on a latitude/longitude grid.
  const pads: number[] = []
  for (let i = 0; i < LAND.length; i += 2) {
    pads.push(...at(LAND[i], LAND[i + 1]).toArray())
  }
  const padGeometry = new THREE.BufferGeometry()
  padGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(pads, 3),
  )
  const padMaterial = new THREE.PointsMaterial({
    size: 2.6,
    sizeAttenuation: false,
  })
  globe.add(new THREE.Points(padGeometry, padMaterial))

  // Traces: each country joins the next one east of it, running along its own
  // latitude and then down the other's meridian, like a routed track.
  const cities = [...USERS].sort((a, b) => a[0] - b[0])
  const traceMaterial = new THREE.LineBasicMaterial({
    transparent: true,
    opacity: 0.55,
  })
  const traces = cities.slice(1).map(([lon, lat], i) => {
    const [fromLon, fromLat] = cities[i]
    const path: import('three').Vector3[] = []
    const steps = Math.max(2, Math.ceil((lon - fromLon) / 2))
    for (let s = 0; s <= steps; s++) {
      path.push(at(fromLon + ((lon - fromLon) * s) / steps, fromLat, 1.004))
    }
    const drop = Math.max(2, Math.ceil(Math.abs(lat - fromLat) / 2))
    for (let s = 1; s <= drop; s++) {
      path.push(at(lon, fromLat + ((lat - fromLat) * s) / drop, 1.004))
    }
    globe.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(path),
        traceMaterial,
      ),
    )
    return path
  })
  const pulseGeometry = new THREE.BufferGeometry()
  const pulsePositions = new THREE.Float32BufferAttribute(traces.length * 3, 3)
  pulseGeometry.setAttribute('position', pulsePositions)
  const pulseMaterial = new THREE.PointsMaterial({
    size: 4.5,
    sizeAttenuation: false,
  })
  globe.add(new THREE.Points(pulseGeometry, pulseMaterial))

  // Glows: one per country, sized by how many people use the app there.
  const glowCanvas = document.createElement('canvas')
  glowCanvas.width = glowCanvas.height = 64
  const context = glowCanvas.getContext('2d')!
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.12, 'rgba(255,255,255,0.95)')
  gradient.addColorStop(0.3, 'rgba(255,255,255,0.3)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const glowTexture = new THREE.CanvasTexture(glowCanvas)
  const glows = USERS.map(([lon, lat, users], i) => {
    const material = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      depthTest: false,
    })
    const sprite = new THREE.Sprite(material)
    sprite.position.copy(at(lon, lat, 1.01))
    globe.add(sprite)
    return {
      sprite,
      material,
      scale: 0.07 + Math.sqrt(users) * 0.011,
      phase: i * 1.7,
    }
  })

  // The QR code, laid over the side of the globe that faces the visitor. It
  // does not turn with the globe: every corner is placed where a straight line
  // from the camera meets the sphere, so on screen it is an exact, flat square
  // grid however the world moves underneath, and a phone can always read it.
  // A dim plate under it keeps land and glows from confusing a scanner.
  const QUIET = 2
  const cells = QR.length + QUIET * 2
  const cell = (globeRadius * 1.32) / cells
  function onGlobe(sx: number, sy: number, radius: number) {
    const a = sx * sx + sy * sy + CAMERA_Z * CAMERA_Z
    const c = CAMERA_Z * CAMERA_Z - radius * radius
    const t = (CAMERA_Z * CAMERA_Z - Math.sqrt(CAMERA_Z ** 4 - a * c)) / a
    return [sx * t, sy * t, CAMERA_Z * (1 - t)]
  }
  function tiles(radius: number, filled: (x: number, y: number) => boolean) {
    const positions: number[] = []
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        if (!filled(x, y)) continue
        const left = (x - cells / 2) * cell
        const top = (cells / 2 - y) * cell
        const a = onGlobe(left, top, radius)
        const b = onGlobe(left + cell, top, radius)
        const c = onGlobe(left, top - cell, radius)
        const d = onGlobe(left + cell, top - cell, radius)
        positions.push(...a, ...c, ...b, ...b, ...c, ...d)
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3),
    )
    return geometry
  }
  const plateMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.86,
    depthTest: false,
  })
  const plate = new THREE.Mesh(
    tiles(globeRadius * 1.012, () => true),
    plateMaterial,
  )
  plate.renderOrder = 10
  // Transparent only so that it is drawn after the plate, not under it.
  const codeMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    depthTest: false,
  })
  const code = new THREE.Mesh(
    tiles(globeRadius * 1.016, (x, y) => QR[y - QUIET]?.[x - QUIET] === '1'),
    codeMaterial,
  )
  code.renderOrder = 11
  scene.add(plate, code)

  // The two label rings share one tilted plane, with the outer labels offset
  // so they sit between the inner ones and never pass over them.
  const circle = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 160 }, (_, i) => {
      const a = (i / 160) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a), Math.sin(a), 0)
    }),
  )
  const ringMaterial = new THREE.LineBasicMaterial()
  const rings = [
    { radius: globeRadius * 1.14, offset: 0, selector: '.ring-inner li' },
    {
      radius: globeRadius * 1.4,
      offset: Math.PI / 6,
      selector: '.ring-outer li',
    },
  ].map((ring) => {
    const group = new THREE.Group()
    group.rotation.set(-0.5, 0, 0.12)
    const line = new THREE.LineLoop(circle, ringMaterial)
    line.scale.setScalar(ring.radius)
    group.add(line)
    world.add(group)
    const labels = Array.from(
      orbit.querySelectorAll<HTMLElement>(ring.selector),
    )
    return { ...ring, group, labels }
  })

  // Greys follow the page's light/dark colours. Glows are light on the dark
  // globe and ink on the light one.
  const scheme = window.matchMedia('(prefers-color-scheme: dark)')
  function paint() {
    const css = getComputedStyle(orbit)
    const value = (name: string) => css.getPropertyValue(name).trim()
    bodyMaterial.color.set(value('--card'))
    plateMaterial.color.set(value('--card'))
    codeMaterial.color.set(value('--ink'))
    padMaterial.color.set(value('--muted'))
    traceMaterial.color.set(value('--muted'))
    ringMaterial.color.set(value('--line'))
    pulseMaterial.color.set(value('--ink'))
    for (const glow of glows) {
      glow.material.color.set(value('--ink'))
      glow.material.blending = scheme.matches
        ? THREE.AdditiveBlending
        : THREE.NormalBlending
    }
  }
  paint()
  scheme.addEventListener('change', paint)

  let width = 1
  let height = 1
  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // One world unit is one CSS pixel at the centre of the scene.
    camera.fov = (Math.atan(height / 2 / CAMERA_Z) * 360) / Math.PI
    camera.updateProjectionMatrix()
  })
  resize.observe(canvas)

  let pointerX = 0
  let pointerY = 0
  function onPointer(event: PointerEvent) {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1
    pointerY = (event.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer)

  const point = new THREE.Vector3()
  const centre = new THREE.Vector3()
  let frame = 0
  function render(now: number) {
    frame = requestAnimationFrame(render)
    const time = now / 1000

    world.rotation.y += (pointerX * 0.15 - world.rotation.y) * 0.05
    world.rotation.x += (pointerY * 0.06 - world.rotation.x) * 0.05
    // Starts with the Atlantic facing the visitor.
    globe.rotation.y = -1.9 + time * 0.09
    world.updateMatrixWorld()

    // Glows pulse, and fade out as they turn to the far side.
    globe.getWorldPosition(centre)
    for (const glow of glows) {
      glow.sprite.getWorldPosition(point)
      const facing = (point.z - centre.z) / globeRadius
      glow.material.opacity = Math.min(1, Math.max(0, facing * 4 + 0.2))
      const pulse = 1 + 0.25 * Math.sin(time * 1.6 + glow.phase)
      glow.sprite.scale.setScalar(glow.scale * pulse)
    }

    traces.forEach((path, i) => {
      const along = ((time * 0.12 + i * 0.37) % 1) * (path.length - 1)
      const from = path[Math.floor(along)]
      const to = path[Math.min(path.length - 1, Math.floor(along) + 1)]
      point.lerpVectors(from, to, along % 1)
      pulsePositions.setXYZ(i, point.x, point.y, point.z)
    })
    pulsePositions.needsUpdate = true

    for (const ring of rings) {
      ring.labels.forEach((label, i) => {
        const a =
          time * 0.07 + ring.offset + (i / ring.labels.length) * Math.PI * 2
        point.set(Math.cos(a) * ring.radius, Math.sin(a) * ring.radius, 0)
        ring.group.localToWorld(point)
        const depth = point.z
        point.project(camera)
        const x = (point.x * width) / 2
        const y = (-point.y * height) / 2
        const scale = CAMERA_Z / (CAMERA_Z - depth)
        label.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
        label.style.opacity = String(0.8 + (0.2 * depth) / ring.radius)
        label.style.zIndex = String(Math.round(depth) + 1000)
      })
    }
    renderer.render(scene, camera)
  }
  orbit.classList.add('is-3d')
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    window.removeEventListener('pointermove', onPointer)
    scheme.removeEventListener('change', paint)
    orbit.classList.remove('is-3d')
    for (const ring of rings) {
      for (const label of ring.labels) label.removeAttribute('style')
    }
    renderer.dispose()
  }
}

export function Orbit3D() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const orbit = canvas?.closest<HTMLElement>('.orbit')
    if (!canvas || !orbit) return
    const desktop = window.matchMedia(DESKTOP)
    const still = window.matchMedia(STILL)
    let stop = () => {}
    let current = 0

    function update() {
      const run = ++current
      stop()
      stop = () => {}
      if (!desktop.matches || still.matches) return
      Promise.all([import('three'), import('./globeData')])
        .then(([THREE, data]) => {
          if (run === current) stop = start(THREE, data, canvas!, orbit!)
        })
        .catch(() => {})
    }
    update()
    desktop.addEventListener('change', update)
    still.addEventListener('change', update)
    return () => {
      current++
      desktop.removeEventListener('change', update)
      still.removeEventListener('change', update)
      stop()
    }
  }, [])

  return <canvas ref={ref} className="orbit-canvas" aria-hidden="true" />
}
