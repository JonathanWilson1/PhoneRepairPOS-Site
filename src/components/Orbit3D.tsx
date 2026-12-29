'use client'

import { useEffect, useRef } from 'react'

type Three = typeof import('three')
type GlobeData = typeof import('./globeData')

const DESKTOP = '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
const STILL = '(prefers-reduced-motion: reduce)'
const CAMERA_Z = 1600
const RAD = Math.PI / 180

/*
  The 3D hero: a greyscale globe whose continents are QR codes. Each continent
  is one code in the shape of its land: the real, square App Store code sits
  in the middle and the rest of the land is filled with modules on the same
  grid. The countries where the app is in use glow, and traces join them. The
  globe turns from continent to continent and holds each one square-on so it
  can be scanned. The feature labels orbit it on two tilted rings.

  The labels stay ordinary HTML, moved each frame to follow the rings, so the
  text is crisp and readable by screen readers.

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
  axis.scale.setScalar(globeRadius)
  world.add(axis)
  const globe = new THREE.Group()
  axis.add(globe)

  // The body of the globe, which also hides everything on its far side.
  const bodyMaterial = new THREE.MeshLambertMaterial()
  globe.add(
    new THREE.Mesh(new THREE.SphereGeometry(0.99, 64, 64), bodyMaterial),
  )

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
      scale: 0.06 + Math.sqrt(users) * 0.007,
      phase: i * 1.7,
    }
  })

  // Land. Away from the continents' codes, every cell of the land grid is a square block,
  // switched on or off and given one of two greys by the bits of the QR code.
  // A code cannot be read off a curved surface, so each continent's grid is laid out
  // to be exactly flat at the moment it faces the visitor: every corner sits
  // where a straight line from the camera meets the sphere.
  const STEP = 2
  const landKeys = new Set<string>()
  for (let i = 0; i < LAND.length; i += 2) {
    landKeys.add(`${LAND[i]},${LAND[i + 1]}`)
  }
  const lonStep = (lat: number) =>
    STEP * Math.max(1, Math.round(1 / Math.cos(lat * RAD)))
  function isLand(lon: number, lat: number) {
    const row = Math.round((lat + 56) / STEP) * STEP - 56
    const step = lonStep(row)
    const column = Math.round((lon + 180) / step) * step - 180
    return landKeys.has(`${column >= 180 ? -180 : column},${row}`)
  }
  const CONTINENTS: [number, number][] = [
    [-100, 45], // North America
    [-58, -12], // South America
    [21, 5], // Africa
    [95, 45], // Asia
    [134, -25], // Australia
  ]
  const AFRICA = 2
  const QUIET = 1
  const cell = 0.021 // one module on screen, in globe radii
  const HALF = (cell * (QR.length + QUIET * 2)) / 2
  // Europe and Arabia would blur Africa's outline, so they stay out of it.
  const inAfrica = (lon: number, lat: number) =>
    lon > -19 &&
    lon < 52 &&
    lat > -36 &&
    lat < 37.6 &&
    !(lat > 35.9 && lon < 0) &&
    !(lat > 33 && lon > 20) &&
    !(lat > 12.5 && lon > 32.5 + (30 - lat) * 0.63)
  // Which continent's code a piece of land belongs to: the nearest one, if it
  // is near enough to sit on that code's grid. -1 is land left as plain blocks.
  const centres = CONTINENTS.map(([lon, lat]) => at(lon, lat))
  function owner(lon: number, lat: number) {
    const point = at(lon, lat)
    let best = -1
    let nearest = 0.55
    centres.forEach((centre, index) => {
      const closeness = point.dot(centre)
      if (closeness > nearest) {
        nearest = closeness
        best = index
      }
    })
    return best === AFRICA && !inAfrica(lon, lat) ? -1 : best
  }
  const distance = CAMERA_Z / globeRadius
  const up = new THREE.Vector3(0, 1, 0)
  const strong: number[] = []
  const soft: number[] = []
  const quad = (
    into: number[],
    a: import('three').Vector3,
    b: import('three').Vector3,
    c: import('three').Vector3,
    d: import('three').Vector3,
  ) =>
    into.push(
      ...a.toArray(),
      ...c.toArray(),
      ...b.toArray(),
      ...b.toArray(),
      ...c.toArray(),
      ...d.toArray(),
    )
  const codes = CONTINENTS.map(([lon, lat], continent) => {
    const normal = at(lon, lat)
    const east = new THREE.Vector3().crossVectors(up, normal).normalize()
    const north = new THREE.Vector3().crossVectors(normal, east)
    // Where the line from the camera through (u, v) meets the globe, worked
    // out for a code that faces the camera and then turned to this one.
    const place = (u: number, v: number) => {
      const a = u * u + v * v + distance * distance
      const c = distance * distance - 1.004 * 1.004
      const t = (distance * distance - Math.sqrt(distance ** 4 - a * c)) / a
      return new THREE.Vector3()
        .addScaledVector(east, u * t)
        .addScaledVector(north, v * t)
        .addScaledVector(normal, distance * (1 - t))
    }
    // A QR code has to keep its square, so the shape comes from the modules
    // round it: the real code sits in the middle of the continent, and the
    // rest of the land is filled with modules on the same grid.
    const size = QR.length
    const onLand = (x: number, y: number) => {
      const u = (x - size / 2) * cell
      const v = (size / 2 - y) * cell
      if (u * u + v * v > 0.8) return false
      const centre = place(u + cell / 2, v - cell / 2)
      const lon = ((Math.atan2(centre.z, -centre.x) / RAD + 360) % 360) - 180
      const lat = Math.asin(centre.y / 1.004) / RAD
      return isLand(lon, lat) && owner(lon, lat) === continent
    }
    const reach = Math.ceil(0.9 / cell)
    for (let y = -reach; y < size + reach; y++) {
      for (let x = -reach; x < size + reach; x++) {
        const u = (x - size / 2) * cell
        const v = (size / 2 - y) * cell
        if (u * u + v * v > 0.8) continue
        const inside = x >= 0 && x < size && y >= 0 && y < size
        if (inside) {
          if (QR[y][x] !== '1') continue
        } else {
          if (
            x >= -QUIET &&
            x < size + QUIET &&
            y >= -QUIET &&
            y < size + QUIET
          ) {
            continue
          }
          if (!onLand(x, y)) continue
          // The coastline is always drawn, so the outline reads as a map;
          // inland, the modules come and go like the bits of a code.
          const coast =
            !onLand(x - 1, y) ||
            !onLand(x + 1, y) ||
            !onLand(x, y - 1) ||
            !onLand(x, y + 1)
          if (!coast && (((x * 73856093) ^ (y * 19349663)) >>> 0) % 100 >= 62) {
            continue
          }
        }
        quad(
          strong,
          place(u, v),
          place(u + cell, v),
          place(u, v - cell),
          place(u + cell, v - cell),
        )
      }
    }
    // The turn that brings this code square-on to the visitor.
    const facing = new THREE.Quaternion()
      .setFromRotationMatrix(new THREE.Matrix4().makeBasis(east, north, normal))
      .invert()
    return { normal, east, north, facing }
  })
  const onCode = (point: import('three').Vector3, margin: number) =>
    codes.some(
      (code) =>
        point.dot(code.normal) > 0 &&
        Math.abs(point.dot(code.east)) < HALF * margin &&
        Math.abs(point.dot(code.north)) < HALF * margin,
    )
  // A glow that sits on a code is kept small, so it cannot hide the modules.
  for (const glow of glows) {
    if (onCode(glow.sprite.position, 1.15))
      glow.scale = Math.min(glow.scale, 0.04)
  }
  for (let i = 0; i < LAND.length; i += 2) {
    const lon = LAND[i]
    const lat = LAND[i + 1]
    const centre = at(lon, lat)
    // Leave each code, and a margin round it, clear.
    if (owner(lon, lat) !== -1) continue
    const row = (lat + 56) / STEP
    const column = Math.round((lon + 180) / lonStep(lat))
    const bits = QR[(row * 7 + column * 3) % QR.length]
    const off = bits[(column * 5 + row) % bits.length] !== '1'
    if (off && (row + column) % 2 === 0) continue
    const w = (lonStep(lat) / 2) * 0.86
    const h = (STEP / 2) * 0.86
    quad(
      (row + column) % 3 === 0 ? soft : strong,
      at(lon - w, lat + h, 1.004),
      at(lon + w, lat + h, 1.004),
      at(lon - w, lat - h, 1.004),
      at(lon + w, lat - h, 1.004),
    )
  }
  const landCodeMaterial = new THREE.MeshBasicMaterial()
  const seaCodeMaterial = new THREE.MeshBasicMaterial()
  for (const [tiles, material] of [
    [strong, landCodeMaterial],
    [soft, seaCodeMaterial],
  ] as const) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(tiles, 3),
    )
    globe.add(new THREE.Mesh(geometry, material))
  }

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
    landCodeMaterial.color.set(value('--ink'))
    seaCodeMaterial.color.set(value('--muted'))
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

    world.rotation.y += (pointerX * 0.04 - world.rotation.y) * 0.05
    world.rotation.x += (pointerY * 0.03 - world.rotation.x) * 0.05
    // The globe turns one continent at a time and holds its code square-on
    // to the visitor, because a code is only readable near that position.
    const beat = time / 5
    const moving = Math.max(0, ((beat % 1) - 0.72) / 0.28)
    const eased = moving * moving * (3 - 2 * moving)
    const index = (Math.floor(beat) + AFRICA) % codes.length
    globe.quaternion.slerpQuaternions(
      codes[index].facing,
      codes[(index + 1) % codes.length].facing,
      eased,
    )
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
