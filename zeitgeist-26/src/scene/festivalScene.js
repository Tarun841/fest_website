import * as THREE from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { ART_SIZE, MARK_VIEWBOX, SHIELD_PATH } from '../components/common/Logo/logoPaths.js'
import shading from '../assets/brand/zeitgeist-shading.webp'

const waveVertex = `
  uniform float time;
  uniform float layer;
  uniform vec3 composition;
  varying vec2 surfaceUV;
  varying vec3 surfaceNormal;
  varying vec3 surfaceTangent;
  varying vec3 eye;

  vec3 ribbon(float u, float v) {
    float x = (u - 0.5) * 21.0;
    float phase = x * (0.52 + composition.z * 0.10) - time + layer * 0.53;
    float twist = 0.60 * sin(x * 0.55 + time) + 0.46 * cos(phase);
    float across = v * 2.0 - 1.0;
    float span = (0.67 + 0.38 * sin(u * 3.14159)) * mix(1.12, 0.83, layer);
    float fold = (0.28 * cos(across * 3.14159) + 0.17 * sin(across * 7.0 + phase)) * span;
    float offset = across * span;
    float distance = (x - composition.x) * 0.36;
    float rise = composition.y * exp(-distance * distance);
    return vec3(
      x + offset * 0.17 * sin(phase),
      0.75 * sin(phase) + 0.29 * sin(phase * 2.0) + offset * cos(twist) - fold * sin(twist) + 0.42 * layer + rise,
      1.30 * cos(phase) + offset * sin(twist) + fold * cos(twist) - 2.30 * layer
    );
  }

  void main() {
    vec3 point = ribbon(uv.x, uv.y);
    vec3 along = ribbon(uv.x + 0.001, uv.y) - point;
    vec3 across = ribbon(uv.x, uv.y + 0.001) - point;
    vec4 viewPoint = modelViewMatrix * vec4(point, 1.0);
    surfaceUV = uv;
    surfaceNormal = normalize(normalMatrix * cross(along, across));
    surfaceTangent = normalize(normalMatrix * along);
    eye = -viewPoint.xyz;
    gl_Position = projectionMatrix * viewPoint;
  }
`

const waveFragment = `
  uniform float time;
  uniform float layer;
  uniform float strength;
  uniform vec3 composition;
  varying vec2 surfaceUV;
  varying vec3 surfaceNormal;
  varying vec3 surfaceTangent;
  varying vec3 eye;

  float hash(vec2 p) {
    p = fract(p * vec2(0.1031, 0.11369));
    p += dot(p, p.yx + 19.19);
    return fract((p.x + p.y) * p.x);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
      mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), f.x),
      f.y
    );
  }

  float turbulence(vec2 p) {
    return 0.56 * noise(p) + 0.27 * noise(p * 2.17 + 8.3) + 0.12 * noise(p * 4.31 - 5.8);
  }

  void main() {
    vec3 n = normalize(surfaceNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 v = normalize(eye);
    vec3 tangent = normalize(surfaceTangent);
    vec2 orbit = vec2(cos(time + layer * 2.1), sin(time + layer * 2.1));
    vec2 p = surfaceUV * vec2(9.3, 3.7) + orbit * vec2(1.2, 0.7) + layer * 9.0;
    vec2 warp = vec2(turbulence(p - 3.8), turbulence(p.yx + 6.5));
    float clouds = turbulence(p + warp * 3.9);
    float strands = turbulence(vec2(p.x * 0.51, p.y * 2.8) + warp * 3.1);
    float folds = 0.5 + 0.5 * cos(surfaceUV.y * 20.0 + clouds * 7.0);
    float facing = abs(dot(n, v));
    float side = 1.0 - abs(surfaceUV.y * 2.0 - 1.0);
    float ends = smoothstep(0.0, 0.07, surfaceUV.x) * smoothstep(0.0, 0.07, 1.0 - surfaceUV.x);
    float density = smoothstep(0.20, 0.70, clouds + 0.20 * strands);
    float wisps = smoothstep(0.39, 0.75, strands + folds * 0.22);
    float light = 0.41 + 0.42 * max(dot(n, normalize(vec3(-0.4, 0.6, 0.7))), 0.0);
    light += 0.24 * (1.0 - abs(dot(tangent, v)));

    float hue = 0.5 + 0.5 * sin(surfaceUV.x * 17.0 - 0.65 * cos(time) + clouds * 4.4 + layer * 2.2);
    vec3 indigo = vec3(0.035, 0.10, 0.82);
    vec3 violet = vec3(0.34, 0.025, 0.91);
    vec3 cyan = vec3(0.025, 0.85, 1.0);
    vec3 rose = vec3(0.97, 0.07, 0.70);
    vec3 color = mix(indigo, violet, hue);
    color = mix(color, mix(cyan, rose, smoothstep(0.33, 0.87, hue)), wisps * 0.83);
    color += vec3(0.06, 0.10, 0.18) * pow(1.0 - facing, 4.0) * density;
    float feather = smoothstep(0.0, 0.44, side);
    float spineDistance = (surfaceUV.y - 0.52 - 0.19 * (clouds - 0.5)) * 7.5;
    float spine = exp(-spineDistance * spineDistance);
    float highlight = spine * (0.13 + wisps * 0.52);
    color = mix(color, mix(vec3(0.21, 0.68, 0.86), vec3(0.74, 0.32, 0.78), composition.z), highlight);
    float opacity = ends * feather * (density * (0.30 + 0.68 * wisps) + highlight * 0.60) * mix(0.98, 0.65, layer);
    gl_FragColor = vec4(color * (0.23 + light), opacity * strength);
    #include <colorspace_fragment>
  }
`

function makeShield(scene) {
  const [x, y, width, height] = MARK_VIEWBOX.split(' ').map(Number)
  const scale = 1 / width
  const artwork = new THREE.Group()
  artwork.scale.set(scale, -scale, scale)
  artwork.position.set(-(x + width / 2) * scale, (y + height / 2) * scale, 0)
  const shield = new THREE.Group()
  shield.add(artwork)
  scene.add(shield)

  const paths = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${SHIELD_PATH}"/></svg>`).paths
  const rim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(paths.flatMap((path) => path.toShapes()), {
      depth: 66, bevelEnabled: true, bevelThickness: 8, bevelSize: 5, bevelSegments: 3, curveSegments: 6,
    }),
    new THREE.MeshStandardMaterial({ color: 0x438bde, metalness: 0.84, roughness: 0.26, side: THREE.DoubleSide }),
  )
  artwork.add(rim)

  const image = new Image()
  image.src = shading
  const face = document.createElement('canvas')
  face.width = width
  face.height = height
  const texture = new THREE.CanvasTexture(face)
  texture.colorSpace = THREE.SRGBColorSpace
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshPhysicalMaterial({
      map: texture, emissiveMap: texture, emissive: 0x6ca8ff, emissiveIntensity: 0.28,
      alphaTest: 0.3, metalness: 0.48, roughness: 0.3, clearcoat: 0.6, side: THREE.DoubleSide,
    }),
  )
  plane.rotation.x = Math.PI
  plane.position.set(x + width / 2, y + height / 2, 75)
  artwork.add(plane)

  const ready = image.decode().then(() => {
    const context = face.getContext('2d')
    context.translate(-x, -y)
    context.clip(new Path2D(SHIELD_PATH), 'evenodd')
    context.drawImage(image, 0, 0, ART_SIZE.width, ART_SIZE.height)
    texture.needsUpdate = true
  })
  return { shield, texture, ready }
}

export function createFestivalScene(page) {
  const host = page.querySelector('.scene-canvas')
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  } catch {
    return undefined
  }

  const scene = new THREE.Scene()
  const softboxes = new RoomEnvironment()
  const environmentGenerator = new THREE.PMREMGenerator(renderer)
  const environment = environmentGenerator.fromScene(softboxes)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.85
  softboxes.dispose()
  environmentGenerator.dispose()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
  camera.position.z = 12

  const wave = new THREE.Group()
  const waveTime = { value: 0 }
  // data-scene-hero: a page without the hero (Coming Soon, /launch) that still wants the full hero ribbon
  const heroBackdrop = 'sceneHero' in page.dataset
  const waveStrength = { value: page.querySelector('#home') || heroBackdrop ? 0.85 : 0.12 }
  const composition = { value: new THREE.Vector3(2.1, 0.8, 0.25) }
  for (const layer of [1, 0.55, 0]) {
    const surface = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 150, 24), new THREE.ShaderMaterial({
      uniforms: { time: waveTime, strength: waveStrength, composition, layer: { value: layer } },
      vertexShader: waveVertex,
      fragmentShader: waveFragment,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
      forceSinglePass: true,
    }))
    surface.frustumCulled = false
    surface.renderOrder = 10 - layer
    wave.add(surface)
  }
  scene.add(wave)
  scene.add(new THREE.HemisphereLight(0xa2eaff, 0x2b0879, 2))
  const light = new THREE.DirectionalLight(0x9aefff, 3)
  light.position.set(-4, 5, 8)
  scene.add(light)

  const { shield, texture, ready } = makeShield(scene)
  const markSlot = page.querySelector('[data-shield-slot]')
  const shieldHandle = page.querySelector('[data-shield-handle]')
  const ambientShield = shield.clone()
  const ambientMaterials = []
  ambientShield.traverse((object) => {
    if (!object.isMesh) return
    object.material = object.material.clone()
    object.material.transparent = true
    object.material.depthWrite = false
    object.material.opacity = 0
    ambientMaterials.push(object.material)
  })
  ambientShield.visible = false
  ambientShield.position.set(0, 0, -2.6)
  scene.add(ambientShield)
  const chapters = Array.from(page.querySelectorAll('[data-scene-profile]'), (chapter) => ({
    chapter,
    profile: Number(chapter.dataset.sceneProfile),
  }))
  const events = page.querySelector('#events')
  const pointer = new THREE.Vector2()
  const gaze = new THREE.Vector2()
  const mix = THREE.MathUtils.lerp
  let width, height, frame, previous
  let elapsed = 0
  let fitted = false
  let disposed = false
  const hero = { handle: shieldHandle, turn: 0, returnAt: 0 }
  const fullTurn = Math.PI * 2
  const unwindSpeed = fullTurn * 2.5 // fastest spin-back, radians per second
  const interactions = new AbortController()

  function attachRotation(control) {
    const { handle } = control
    const options = { signal: interactions.signal }
    handle.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return
      control.drag = { id: event.pointerId, x: event.clientX, angle: control.turn, width: handle.clientWidth }
      handle.setPointerCapture(event.pointerId)
    }, options)
    handle.addEventListener('pointermove', (event) => {
      const { drag } = control
      if (drag?.id !== event.pointerId) return
      control.turn = drag.angle + (event.clientX - drag.x) / Math.max(drag.width * 0.8, 1) * fullTurn
    }, options)
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      handle.addEventListener(type, (event) => {
        if (control.drag?.id === event.pointerId) {
          control.drag = undefined
          control.returnAt = performance.now() + 180
        }
      }, options)
    }
    handle.addEventListener('keydown', (event) => {
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
      if (!direction) return
      event.preventDefault()
      control.turn += direction * Math.PI / 6
      control.returnAt = performance.now() + 700
    }, options)
    handle.addEventListener('click', (event) => {
      if (event.detail === 0) {
        control.turn += fullTurn
        control.returnAt = performance.now() + 900
      }
    }, options)
  }

  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    fitted = false
    camera.aspect = width / Math.max(height, 1)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width <= 760 ? 1 : 1.65))
    renderer.setSize(width, height, false)
  }

  function move(event) {
    if (event.pointerType === 'touch') return
    pointer.set(event.clientX / width * 2 - 1, 1 - event.clientY / height * 2)
  }

  function reset() {
    pointer.set(0, 0)
  }

  function draw(now) {
    frame = requestAnimationFrame(draw)
    const mobile = width <= 760
    const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0.016
    previous = now
    elapsed += dt
    const worldHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const worldWidth = worldHeight * camera.aspect
    // no hero on this page: park the shield off-screen (hidden), centred so the wave stays centred
    const rect = markSlot?.getBoundingClientRect() ?? { left: width / 2, top: -height, width: 0, height: 0, bottom: -1 }
    const x = ((rect.left + rect.width / 2) / width - 0.5) * worldWidth
    const y = (0.5 - (rect.top + rect.height / 2) / height) * worldHeight
    const ease = fitted ? 1 - Math.exp(-dt * 6) : 1
    fitted = true
    shield.visible = rect.bottom > 0
    gaze.lerp(pointer, ease)
    shield.position.set(x + gaze.x * 0.12, y + gaze.y * 0.10, 0)
    shield.scale.setScalar(rect.width / width * worldWidth)
    // On release, spin back through every turn the visitor added, ending at the starting angle.
    // Eases in near the end; capped so a big spin visibly rewinds instead of snapping back.
    if (!hero.drag && now >= hero.returnAt) {
      const step = -hero.turn * (1 - Math.exp(-dt * 4))
      const maxStep = unwindSpeed * dt
      hero.turn += THREE.MathUtils.clamp(step, -maxStep, maxStep)
    }
    shield.rotation.y = mix(shield.rotation.y, hero.turn, hero.drag ? Math.max(ease, 0.48) : ease)
    shield.rotation.x = mix(shield.rotation.x, 0, ease)
    shield.rotation.z = 0
    light.position.set(shield.visible ? -4 + gaze.x * 4 : -4, shield.visible ? 5 + gaze.y * 2 : 5, 8)

    let waveCenter = x
    let bend = 0.7
    let tint = 0.28
    let visibleContent = 0
    const category = events?.dataset.category
    const track = { all: 1, event: 1, contest: 2, special: 3 }[category] ?? 1
    for (const { chapter, profile } of chapters) {
      const section = chapter.getBoundingClientRect()
      if (section.height <= 0 || section.bottom <= 0 || section.top >= height) continue
      const visibleHeight = Math.min(section.bottom, height) - Math.max(section.top, 0)
      const visibility = THREE.MathUtils.smoothstep(visibleHeight, 0, Math.min(height * 0.55, section.height))
      const sway = Math.sin(profile * 1.8) * worldWidth * (mobile ? 0.055 : 0.10)
      waveCenter = mix(waveCenter, sway, visibility)
      const shape = profile === 1 ? track : profile
      visibleContent += visibleHeight
      bend = mix(bend, 1.2 + shape * 0.18, visibility)
      tint = mix(tint, shape / 6, visibility)
    }
    const ambientVisibility = THREE.MathUtils.smoothstep(visibleContent, 0, height * 0.38)
    const opacity = mix(ambientMaterials[0].opacity, ambientVisibility * 0.035, ease)
    ambientMaterials.forEach((material) => { material.opacity = opacity })
    ambientShield.visible = opacity > 0.005
    ambientShield.scale.setScalar(Math.min(worldWidth * 0.55, worldHeight * 0.42))
    ambientShield.rotation.set(0, 0, 0)
    const heroProgress = heroBackdrop ? 0 : markSlot ? THREE.MathUtils.smoothstep(window.scrollY, 0, height * 0.65) : 1
    waveStrength.value = mix(waveStrength.value, mix(0.85, 0.12, heroProgress), ease)

    composition.value.set(
      mix(composition.value.x, waveCenter * 1.23, ease),
      mix(composition.value.y, bend, ease),
      mix(composition.value.z, tint, ease),
    )
    wave.position.set(0, -worldHeight * (mobile ? 0.34 : 0.31), -3)
    wave.rotation.z = 0.08
    waveTime.value = (elapsed % 21) * (Math.PI * 2 / 21)
    renderer.render(scene, camera)
  }

  function visibility() {
    cancelAnimationFrame(frame)
    previous = undefined
    if (!disposed && !document.hidden) frame = requestAnimationFrame(draw)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    interactions.abort()
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', move)
    document.documentElement.removeEventListener('pointerleave', reset)
    document.removeEventListener('visibilitychange', visibility)
    renderer.domElement.removeEventListener('webglcontextlost', dispose)
    renderer.domElement.remove()
    delete page.dataset.sceneReady
    const resources = new Set()
    scene.traverse(({ geometry, material }) => {
      if (geometry) resources.add(geometry)
      if (material) resources.add(material)
    })
    resources.forEach((resource) => resource.dispose())
    texture.dispose()
    environment.dispose()
    renderer.dispose()
  }

  ready.then(() => {
    if (disposed) return
    host.append(renderer.domElement)
    resize()
    if (shieldHandle) attachRotation(hero)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', visibility)
    renderer.domElement.addEventListener('webglcontextlost', dispose)
    if (!document.hidden) draw(performance.now())
    page.dataset.sceneReady = ''
  }).catch(dispose)

  return dispose
}
