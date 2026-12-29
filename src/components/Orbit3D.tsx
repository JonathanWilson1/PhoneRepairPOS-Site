'use client'

import { useEffect, useRef } from 'react'

type Three = typeof import('three')

const DESKTOP = '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'
const STAGE_COLOURS = [
  '#547abd',
  '#d1944d',
  '#80619e',
  '#c7a34d',
  '#4f9e73',
  '#949499',
]
const CAMERA_Z = 1600

/*
  The 3D hero. three.js draws what sits BEHIND the QR code (a slowly turning
  sphere of dots, two tilted orbit rings, six stage-coloured satellites), and
  each frame the real DOM labels are moved along those rings, scaled and faded
  by depth. The QR code and the labels stay ordinary HTML, so the code scans
  and the text is crisp and readable by screen readers.

  It is an enhancement: three.js loads after first paint, on desktop only, and
  never with reduced motion. Until then (or if WebGL is missing) the CSS orbit
  in home.css is what shows.
*/
function start(THREE: Three, canvas: HTMLCanvasElement, orbit: HTMLElement) {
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

  const r2 = (orbit.clientHeight - 40) / 2
  const r1 = r2 * 0.72

  // Sphere of dots.
  const count = 1800
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const a = i * Math.PI * (3 - Math.sqrt(5))
    positions.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3)
  }
  const dotGeometry = new THREE.BufferGeometry()
  dotGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const dotMaterial = new THREE.PointsMaterial({
    size: 3.6,
    transparent: true,
    opacity: 0.7,
  })
  const dots = new THREE.Points(dotGeometry, dotMaterial)
  dots.scale.setScalar(r2 * 1.2)
  world.add(dots)

  // The two label rings share one tilted plane, with the outer labels offset
  // so they sit between the inner ones and never pass over them.
  const circle = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 160 }, (_, i) => {
      const a = (i / 160) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a), Math.sin(a), 0)
    }),
  )
  const lineMaterial = new THREE.LineBasicMaterial({ transparent: true })
  const rings = [
    { radius: r1, offset: 0, selector: '.ring-inner li' },
    {
      radius: r2,

      offset: Math.PI / 6,
      selector: '.ring-outer li',
    },
  ].map((ring) => {
    const group = new THREE.Group()
    group.rotation.set(-0.5, 0, 0.12)
    const line = new THREE.LineLoop(circle, lineMaterial)
    line.scale.setScalar(ring.radius)
    group.add(line)
    world.add(group)
    const labels = Array.from(
      orbit.querySelectorAll<HTMLElement>(ring.selector),
    )
    return { ...ring, group, labels }
  })

  // Six satellites in the app's job-stage colours.
  const ball = new THREE.SphereGeometry(1, 20, 20)
  const satellites = STAGE_COLOURS.map((colour, i) => {
    const pivot = new THREE.Group()
    pivot.rotation.set(-0.9 + i * 0.35, i * 1.1, 0)
    const spinner = new THREE.Group()
    const mesh = new THREE.Mesh(
      ball,
      new THREE.MeshBasicMaterial({ color: colour }),
    )
    mesh.position.x = r1 + ((r2 * 1.25 - r1) * i) / 5
    mesh.scale.setScalar(5 + (i % 3))
    spinner.add(mesh)
    pivot.add(spinner)
    world.add(pivot)
    return { spinner, speed: 0.5 - i * 0.05, phase: i * 2 }
  })

  // Ink, line and background follow the page's light/dark colours.
  const scheme = window.matchMedia('(prefers-color-scheme: dark)')
  function paint() {
    const css = getComputedStyle(orbit)
    const value = (name: string) => css.getPropertyValue(name).trim()
    dotMaterial.color.set(value('--ink'))
    lineMaterial.color.set(value('--muted'))
    scene.fog = new THREE.Fog(
      value('--bg'),
      CAMERA_Z - r2 * 0.4,
      CAMERA_Z + r2 * 1.5,
    )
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
  let frame = 0
  function render(now: number) {
    frame = requestAnimationFrame(render)
    const time = now / 1000

    world.rotation.y += (pointerX * 0.15 - world.rotation.y) * 0.05
    world.rotation.x += (pointerY * 0.06 - world.rotation.x) * 0.05
    dots.rotation.y = time * 0.05
    for (const s of satellites) s.spinner.rotation.z = time * s.speed + s.phase
    world.updateMatrixWorld()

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
      import('three')
        .then((THREE) => {
          if (run === current) stop = start(THREE, canvas!, orbit!)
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
