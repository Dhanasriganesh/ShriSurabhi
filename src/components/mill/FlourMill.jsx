import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { millScroll, readStoryProgress, storyIsVisible } from '../../lib/millScroll'

const RIM_Y = 0.64
const PILE_Y = 0.56
const GAP = { x: 0.5, y: -0.06 }
const SACK = { x: 0.84, y: -0.18 }

function smoothstep(edge0, edge1, x) {
  const span = edge1 - edge0 || 1
  const t = Math.min(1, Math.max(0, (x - edge0) / span))
  return t * t * (3 - 2 * t)
}

function mulberry32(seed) {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildSeeds(count, salt, sizeMin, sizeSpan) {
  const rand = mulberry32(salt)
  return Array.from({ length: count }, () => ({
    x: (rand() - 0.5) * 2,
    z: (rand() - 0.5) * 2,
    speed: 0.14 + rand() * 0.22,
    phase: rand(),
    size: sizeMin + rand() * sizeSpan,
  }))
}

const WHEAT = buildSeeds(140, 11, 0.007, 0.004)
const JOWAR = buildSeeds(80, 29, 0.008, 0.004)
const FLOUR = buildSeeds(280, 47, 0.0055, 0.0035)

const DUST = Array.from({ length: 18 }, (_, i) => {
  const rand = mulberry32(90 + i)
  const wide = i > 12
  return {
    x: SACK.x - 0.2 + rand() * 0.42,
    y: SACK.y - 0.02 + (rand() - 0.35) * 0.16,
    z: 0.32 + rand() * 0.18,
    speed: 0.07 + rand() * 0.1,
    phase: rand(),
    size: wide ? 0.7 + rand() * 0.4 : 0.32 + rand() * 0.3,
    opacity: wide ? 0.34 + rand() * 0.16 : 0.42 + rand() * 0.2,
  }
})

function canvasTexture(size, draw, colorSpace) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  draw(canvas.getContext('2d'), size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = colorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = 4
  return texture
}

function makeTextures() {
  const stone = canvasTexture(512, (ctx, size) => {
    ctx.fillStyle = '#8f8476'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 9000; i += 1) {
      const pick = Math.random()
      const shade = pick < 0.3 ? 18 + Math.random() * 20 : pick > 0.72 ? 210 + Math.random() * 40 : 130 + Math.random() * 30
      ctx.fillStyle = `rgba(${shade}, ${shade - 2}, ${shade - 8}, ${0.55 + Math.random() * 0.45})`
      const w = 2 + Math.random() * 5
      ctx.beginPath()
      ctx.ellipse(Math.random() * size, Math.random() * size, w, w * (0.45 + Math.random() * 0.4), Math.random() * 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }, THREE.SRGBColorSpace)
  stone.repeat.set(3, 1)

  const enamel = canvasTexture(512, (ctx, size) => {
    const wash = ctx.createLinearGradient(0, 0, 0, size)
    wash.addColorStop(0, '#f3eee6')
    wash.addColorStop(0.55, '#e4dcd0')
    wash.addColorStop(1, '#c9bfb0')
    ctx.fillStyle = wash
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 900; i += 1) {
      ctx.fillStyle = `rgba(60, 48, 36, ${Math.random() * 0.06})`
      ctx.fillRect(Math.random() * size, Math.random() * size, 4, 1)
    }
  }, THREE.SRGBColorSpace)

  const sack = canvasTexture(512, (ctx, size) => {
    ctx.fillStyle = '#e6d3b0'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < size; i += 3) {
      ctx.strokeStyle = i % 6 === 0 ? 'rgba(92, 64, 32, 0.55)' : 'rgba(120, 88, 48, 0.28)'
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(size, i)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, size)
      ctx.stroke()
    }
  }, THREE.SRGBColorSpace)
  sack.repeat.set(3, 2)

  const dust = canvasTexture(128, (ctx, size) => {
    const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    glow.addColorStop(0, 'rgba(255, 252, 246, 0.9)')
    glow.addColorStop(0.22, 'rgba(244, 236, 220, 0.45)')
    glow.addColorStop(0.55, 'rgba(232, 222, 204, 0.12)')
    glow.addColorStop(1, 'rgba(232, 222, 204, 0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, size, size)
  }, THREE.SRGBColorSpace)

  const shadow = canvasTexture(256, (ctx, size) => {
    const shade = ctx.createRadialGradient(size / 2, size / 2, size * 0.05, size / 2, size / 2, size / 2)
    shade.addColorStop(0, 'rgba(28, 23, 18, 0.5)')
    shade.addColorStop(0.5, 'rgba(28, 23, 18, 0.16)')
    shade.addColorStop(1, 'rgba(28, 23, 18, 0)')
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, size, size)
  }, THREE.SRGBColorSpace)

  const brush = canvasTexture(256, (ctx, size) => {
    ctx.fillStyle = '#8e8e8e'
    ctx.fillRect(0, 0, size, size)
    for (let y = 0; y < size; y += 1) {
      const v = 90 + Math.random() * 130
      ctx.fillStyle = `rgb(${v},${v},${v})`
      ctx.fillRect(0, y, size, 1)
    }
  }, THREE.LinearSRGBColorSpace)

  const wall = canvasTexture(768, (ctx, size) => {
    const lime = ctx.createLinearGradient(0, 0, size, size)
    lime.addColorStop(0, '#e0b06a')
    lime.addColorStop(0.5, '#d09a52')
    lime.addColorStop(1, '#c48a42')
    ctx.fillStyle = lime
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 4000; i += 1) {
      const shade = 180 + Math.random() * 50
      ctx.fillStyle = `rgba(${shade}, ${shade - 20}, ${shade - 50}, ${0.04 + Math.random() * 0.06})`
      ctx.fillRect(Math.random() * size, Math.random() * size, 3 + Math.random() * 8, 2)
    }
    ctx.globalCompositeOperation = 'destination-in'
    const fade = ctx.createRadialGradient(size * 0.48, size * 0.46, size * 0.12, size * 0.5, size * 0.48, size * 0.5)
    fade.addColorStop(0, 'rgba(0, 0, 0, 1)')
    fade.addColorStop(0.72, 'rgba(0, 0, 0, 0.94)')
    fade.addColorStop(0.88, 'rgba(0, 0, 0, 0.4)')
    fade.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, size, size)
    ctx.globalCompositeOperation = 'source-over'
  }, THREE.SRGBColorSpace)
  wall.wrapS = THREE.ClampToEdgeWrapping
  wall.wrapT = THREE.ClampToEdgeWrapping

  return { stone, enamel, sack, dust, shadow, brush, wall }
}

function writeGrains(mesh, seeds, allow, time, dummy, oval) {
  const pile = Math.min(48, seeds.length)
  for (let i = 0; i < seeds.length; i += 1) {
    const seed = seeds[i]
    dummy.rotation.set(seed.phase * 4, time * 0.3, seed.phase * 2)
    const sx = seed.size * (oval ? 0.72 : 0.95)
    const sy = seed.size * (oval ? 1.55 : 1.05)
    if (i < pile) {
      const nest = (i % 6) * 0.008
      dummy.position.set(seed.x * 0.16, PILE_Y + nest, seed.z * 0.16)
      dummy.scale.set(sx, sy, sx)
    } else if (seed.phase > allow) {
      dummy.scale.setScalar(0)
      dummy.position.set(0, RIM_Y, 0)
    } else {
      const cycle = (time * seed.speed + seed.phase) % 1
      dummy.position.set(
        seed.x * 0.1 * (0.35 + cycle * 0.4),
        RIM_Y + 0.42 - cycle * 0.5,
        seed.z * 0.1 * (0.35 + cycle * 0.4),
      )
      const visible = cycle > 0.05 && cycle < 0.92
      dummy.scale.set(visible ? sx : 0, visible ? sy : 0, visible ? sx : 0)
    }
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
  }
  mesh.instanceMatrix.needsUpdate = true
}

function writeFlour(mesh, seeds, allow, time, dummy) {
  for (let i = 0; i < seeds.length; i += 1) {
    const seed = seeds[i]
    if (seed.phase > allow) {
      dummy.scale.setScalar(0)
      dummy.position.set(SACK.x, SACK.y, 0)
    } else {
      const cycle = (time * (seed.speed + 0.32) + seed.phase) % 1
      if (cycle < 0.55) {
        const t = cycle / 0.55
        dummy.position.set(
          GAP.x + t * (SACK.x - GAP.x) + seed.x * 0.02,
          GAP.y + 0.04 - t * 0.16,
          0.26 + seed.z * 0.03,
        )
      } else {
        const t = (cycle - 0.55) / 0.45
        dummy.position.set(
          SACK.x + seed.x * 0.05,
          SACK.y - t * 0.38,
          0.28 + seed.z * 0.04,
        )
      }
      dummy.scale.setScalar(cycle > 0.94 ? 0 : seed.size)
    }
    dummy.rotation.set(0, 0, 0)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
  }
  mesh.instanceMatrix.needsUpdate = true
}

function Lights() {
  const { gl, scene } = useThree()
  useLayoutEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = pmrem.fromScene(room, 0.04)
    scene.environment = target.texture
    scene.environmentIntensity = 1
    room.dispose()
    pmrem.dispose()
    return () => {
      target.texture.dispose()
      scene.environment = null
    }
  }, [gl, scene])

  return (
    <>
      <hemisphereLight args={['#fff4e8', '#5c4636', 0.45]} />
      <ambientLight intensity={0.12} />
      <directionalLight position={[3.2, 6.4, 4.6]} intensity={2.8} color="#fff5e8" />
      <directionalLight position={[-3.6, 2.8, 2.4]} intensity={0.65} color="#f0c8a4" />
      <directionalLight position={[2.4, 1.4, -3]} intensity={0.55} color="#fffaf3" />
    </>
  )
}

function MillScene() {
  const anchor = useRef(null)
  const group = useRef(null)
  const runner = useRef(null)
  const pulley = useRef(null)
  const sack = useRef(null)
  const mound = useRef(null)
  const wheat = useRef(null)
  const jowar = useRef(null)
  const flour = useRef(null)
  const dustRefs = useRef([])
  const mistRefs = useRef([])
  const smooth = useRef(0)
  const px = useRef(0)
  const py = useRef(0)
  const loop = useRef('always')
  const mobile = useRef(window.innerWidth < 900)
  const reduce = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const setFrameloop = useThree((state) => state.setFrameloop)
  const camera = useThree((state) => state.camera)
  const textures = useMemo(() => makeTextures(), [])

  const grainGeo = useMemo(() => new THREE.SphereGeometry(1, 8, 6), [])
  const flourGeo = useMemo(() => new THREE.SphereGeometry(1, 5, 4), [])
  const wheatMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c9842e', roughness: 0.58, metalness: 0.04 }), [])
  const jowarMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#9a4e28', roughness: 0.66, metalness: 0.02 }), [])
  const flourMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f7f1e4', roughness: 1 }), [])
  const steel = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#b7bdc4',
    metalness: 1,
    roughness: 0.24,
    roughnessMap: textures.brush,
    envMapIntensity: 1.35,
  }), [textures])
  const iron = useMemo(() => new THREE.MeshStandardMaterial({ color: '#24211e', metalness: 0.8, roughness: 0.42 }), [])
  const brass = useMemo(() => new THREE.MeshStandardMaterial({ color: '#b18448', metalness: 0.85, roughness: 0.28, envMapIntensity: 1.2 }), [])
  const enamel = useMemo(() => new THREE.MeshPhysicalMaterial({
    map: textures.enamel,
    color: '#f6f1e8',
    roughness: 0.34,
    metalness: 0.04,
    clearcoat: 0.12,
    clearcoatRoughness: 0.55,
  }), [textures])
  const stoneMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: textures.stone,
    color: '#b7a892',
    roughness: 0.96,
    metalness: 0,
  }), [textures])
  const sackMat = useMemo(() => new THREE.MeshStandardMaterial({
    map: textures.sack,
    color: '#f3e6cc',
    roughness: 1,
  }), [textures])
  const hopperPoints = useMemo(() => [
    new THREE.Vector2(0.145, 0),
    new THREE.Vector2(0.16, 0.04),
    new THREE.Vector2(0.24, 0.14),
    new THREE.Vector2(0.34, 0.28),
    new THREE.Vector2(0.42, 0.42),
    new THREE.Vector2(0.45, 0.48),
  ], [])
  const hopperInner = useMemo(() => [
    new THREE.Vector2(0.06, 0.02),
    new THREE.Vector2(0.14, 0.12),
    new THREE.Vector2(0.24, 0.24),
    new THREE.Vector2(0.34, 0.38),
  ], [])
  const sackPoints = useMemo(() => [
    new THREE.Vector2(0.14, 0),
    new THREE.Vector2(0.24, 0.05),
    new THREE.Vector2(0.3, 0.2),
    new THREE.Vector2(0.29, 0.42),
    new THREE.Vector2(0.22, 0.6),
    new THREE.Vector2(0.13, 0.74),
    new THREE.Vector2(0.11, 0.82),
    new THREE.Vector2(0.14, 0.9),
  ], [])

  useEffect(() => () => {
    grainGeo.dispose()
    flourGeo.dispose()
    wheatMat.dispose()
    jowarMat.dispose()
    flourMat.dispose()
    steel.dispose()
    iron.dispose()
    brass.dispose()
    enamel.dispose()
    stoneMat.dispose()
    sackMat.dispose()
    Object.values(textures).forEach((texture) => texture.dispose())
  }, [brass, enamel, flourGeo, flourMat, grainGeo, iron, jowarMat, sackMat, steel, stoneMat, textures, wheatMat])

  useEffect(() => {
    const update = () => {
      millScroll.current = readStoryProgress()
      mobile.current = window.innerWidth < 900
      const next = storyIsVisible() ? 'always' : 'never'
      if (next !== loop.current) {
        loop.current = next
        setFrameloop(next)
      }
    }
    const onMove = (event) => {
      if (window.matchMedia('(pointer: coarse)').matches) return
      millScroll.px = (event.clientX / window.innerWidth) * 2 - 1
      millScroll.py = (event.clientY / window.innerHeight) * 2 - 1
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('pointermove', onMove)
      millScroll.current = 0
      millScroll.px = 0
      millScroll.py = 0
    }
  }, [setFrameloop])

  useLayoutEffect(() => {
    ;[wheat.current, jowar.current, flour.current].forEach((mesh) => {
      if (!mesh) return
      dummy.scale.set(0, 0, 0)
      dummy.updateMatrix()
      for (let i = 0; i < mesh.count; i += 1) mesh.setMatrixAt(i, dummy.matrix)
      mesh.instanceMatrix.needsUpdate = true
      mesh.frustumCulled = false
    })
  }, [dummy])

  useFrame((_, dt) => {
    const delta = Math.min(dt, 0.033)
    const motion = reduce.current ? 0.25 : 1
    smooth.current = THREE.MathUtils.damp(smooth.current, millScroll.current, 3.2, delta)
    px.current = THREE.MathUtils.damp(px.current, millScroll.px, 2.2, delta)
    py.current = THREE.MathUtils.damp(py.current, millScroll.py, 2.2, delta)
    const progress = smooth.current
    const pour = 0.62 + smoothstep(0.16, 0.48, progress) * 0.38
    const jowarPour = smoothstep(0.38, 0.66, progress)
    const grind = 0.7 + smoothstep(0.4, 0.8, progress) * 0.3

    const rig = group.current
    const stage = anchor.current
    if (!stage || !rig || !pulley.current || !wheat.current || !jowar.current || !flour.current || !sack.current || !mound.current) return
    const desk = !mobile.current
    stage.position.set(
      (desk ? 1.55 : 0) + px.current * 0.03,
      (desk ? 0.04 : 0.62) - py.current * 0.015,
      0,
    )
    rig.rotation.y = -0.42 + progress * 0.18 + px.current * 0.04
    rig.rotation.x = 0.02
    rig.scale.setScalar(desk ? 1.06 : 0.4)

    const spin = delta * motion * (0.4 + grind * 1.8)
    pulley.current.rotation.z -= spin
    if (runner.current) runner.current.rotation.y += spin * 0.55

    const fill = 0.55 + smoothstep(0.45, 0.92, progress) * 0.45
    sack.current.scale.set(1, 0.94 + fill * 0.1, 1)
    mound.current.scale.setScalar(0.85 + fill * 0.4)

    const time = (performance.now() / 1000) * motion
    writeGrains(wheat.current, WHEAT, pour, time, dummy, true)
    writeGrains(jowar.current, JOWAR, jowarPour, time, dummy, false)
    writeFlour(flour.current, FLOUR, grind, time, dummy)

    dustRefs.current.forEach((sprite, index) => {
      if (!sprite) return
      const seed = DUST[index]
      const cycle = (time * seed.speed + seed.phase) % 1
      sprite.position.set(
        seed.x + Math.sin(time * 0.4 + seed.phase * 5) * 0.06,
        seed.y + cycle * 0.55,
        seed.z,
      )
      sprite.material.opacity = (1 - cycle) * seed.opacity * (0.9 + grind * 0.35)
      const size = seed.size * (0.8 + cycle)
      sprite.scale.set(size, size * 1.2, 1)
    })

    mistRefs.current.forEach((sprite, index) => {
      if (!sprite) return
      const cycle = (time * 0.42 + index * 0.1) % 1
      const drop = cycle > 0.62 ? (cycle - 0.62) * 0.7 : 0
      sprite.position.set(
        GAP.x + Math.min(cycle, 0.62) / 0.62 * (SACK.x - GAP.x),
        GAP.y + 0.08 - Math.min(cycle, 0.62) * 0.22 - drop,
        0.34,
      )
      sprite.material.opacity = 0.22 + grind * 0.15
      const size = 0.16 + cycle * 0.14
      sprite.scale.set(size, size, 1)
    })

    camera.position.z = desk ? 5.35 : 7.5
    camera.fov = desk ? 28 : 32
    camera.updateProjectionMatrix()
    camera.position.x = THREE.MathUtils.damp(camera.position.x, (desk ? 0.05 : 0) + px.current * 0.04, 2, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, (desk ? 0.68 : 0.9) - py.current * 0.03, 2, delta)
    camera.lookAt(desk ? 0.48 : 0, desk ? -0.12 : 0.15, 0)
  })

  return (
    <group ref={anchor}>
      <mesh position={[1.15, 0.02, -0.35]} renderOrder={-1}>
        <circleGeometry args={[3.15, 64]} />
        <meshBasicMaterial map={textures.wall} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0.1]} position={[0.22, -1.14, 0]}>
        <circleGeometry args={[1.35, 48]} />
        <meshBasicMaterial map={textures.shadow} transparent depthWrite={false} />
      </mesh>

      <mesh position={[0.04, -1.05, 0]} material={iron}>
        <boxGeometry args={[1.72, 0.1, 1.02]} />
      </mesh>

      <mesh position={[-0.52, -0.78, 0.02]} material={iron}>
        <boxGeometry args={[0.38, 0.36, 0.34]} />
      </mesh>
      {[-0.1, -0.02, 0.06].map((offset) => (
        <mesh key={offset} position={[-0.52, -0.78 + offset, 0.2]} material={steel}>
          <boxGeometry args={[0.4, 0.015, 0.012]} />
        </mesh>
      ))}

      <mesh position={[0, -0.62, 0]} material={enamel}>
        <cylinderGeometry args={[0.52, 0.58, 0.5, 48]} />
      </mesh>
      <mesh position={[0, -0.36, 0]} material={steel}>
        <cylinderGeometry args={[0.6, 0.6, 0.04, 48]} />
      </mesh>

      <mesh position={[0, -0.24, 0]} material={stoneMat}>
        <cylinderGeometry args={[0.5, 0.52, 0.18, 56]} />
      </mesh>
      <mesh ref={runner} position={[0, -0.08, 0]} material={stoneMat}>
        <cylinderGeometry args={[0.46, 0.48, 0.14, 56]} />
      </mesh>
      <mesh position={[0, -0.16, 0]} material={iron}>
        <cylinderGeometry args={[0.505, 0.505, 0.02, 48]} />
      </mesh>
      <mesh position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]} material={brass}>
        <torusGeometry args={[0.52, 0.02, 8, 48]} />
      </mesh>
      <mesh position={[0, 0.0, 0]} material={brass}>
        <cylinderGeometry args={[0.07, 0.09, 0.045, 16]} />
      </mesh>
      {[0.15, 0.26, 0.36].map((radius) => (
        <mesh key={radius} position={[0, -0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.007, 6, 40]} />
          <meshStandardMaterial color="#4a4036" roughness={1} />
        </mesh>
      ))}

      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.56, -0.36, Math.sin(angle) * 0.56]} material={brass}>
            <cylinderGeometry args={[0.018, 0.018, 0.045, 8]} />
          </mesh>
        )
      })}

      <mesh position={[0, 0.18, 0]} material={steel}>
        <cylinderGeometry args={[0.12, 0.15, 0.38, 28]} />
      </mesh>
      <mesh position={[0, 0.16, 0]} material={steel}>
        <latheGeometry args={[hopperPoints, 48]} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <latheGeometry args={[hopperInner, 36]} />
        <meshStandardMaterial color="#1c1612" roughness={0.9} metalness={0.05} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, RIM_Y, 0]} rotation={[Math.PI / 2, 0, 0]} material={steel}>
        <torusGeometry args={[0.45, 0.018, 12, 48]} />
      </mesh>

      <group position={[0.66, -0.16, 0.08]} rotation={[0.12, 0.2, -1.15]}>
        <mesh material={steel}>
          <cylinderGeometry args={[0.045, 0.055, 0.58, 18]} />
        </mesh>
      </group>

      <group ref={sack} position={[SACK.x, -1.0, 0.14]}>
        <mesh material={sackMat}>
          <latheGeometry args={[sackPoints, 32]} />
        </mesh>
        <mesh position={[0, 0.76, 0]} material={iron}>
          <torusGeometry args={[0.11, 0.014, 8, 20]} />
        </mesh>
        <mesh ref={mound} position={[0.01, 0.84, 0.02]}>
          <sphereGeometry args={[0.12, 20, 12, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
          <meshStandardMaterial color="#f4eee2" roughness={1} />
        </mesh>
      </group>

      <group ref={pulley} position={[-0.28, -0.78, 0.26]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={steel}>
          <cylinderGeometry args={[0.12, 0.12, 0.045, 24]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={iron}>
          <torusGeometry args={[0.12, 0.014, 8, 24]} />
        </mesh>
      </group>

      <mesh position={[0.02, -0.58, 0.56]} material={brass}>
        <boxGeometry args={[0.26, 0.07, 0.015]} />
      </mesh>

      <instancedMesh ref={wheat} args={[grainGeo, wheatMat, WHEAT.length]} />
      <instancedMesh ref={jowar} args={[grainGeo, jowarMat, JOWAR.length]} />
      <instancedMesh ref={flour} args={[flourGeo, flourMat, FLOUR.length]} />

      {DUST.map((seed, index) => (
        <sprite
          key={index}
          ref={(node) => { dustRefs.current[index] = node }}
          position={[seed.x, seed.y, seed.z]}
        >
          <spriteMaterial map={textures.dust} transparent depthWrite={false} color="#f3eee4" />
        </sprite>
      ))}
      {Array.from({ length: 10 }, (_, index) => (
        <sprite key={`mist-${index}`} ref={(node) => { mistRefs.current[index] = node }}>
          <spriteMaterial map={textures.dust} transparent depthWrite={false} color="#f7f3ea" />
        </sprite>
      ))}
      </group>
    </group>
  )
}

export default function FlourMill() {
  if (typeof window !== 'undefined' && window.innerWidth < 900) return null
  return (
    <div className="mill-stage pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.35]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
        camera={{ position: [0.05, 0.68, 5.35], fov: 28, near: 0.1, far: 30 }}
        style={{ pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMappingExposure = 1.12
        }}
      >
        <Lights />
        <MillScene />
      </Canvas>
    </div>
  )
}
