import * as THREE from 'three'

const sculptureProfiles = [
  [3, 0.22, 0.48, 0.23], // About
  [4, 0.16, 0.66, 0.19], // Code
  [3, 0.29, 0.26, 0.33], // Build
  [5, 0.12, 0.56, 0.16], // Compete
  [2, 0.37, 0.48, 0.24], // Workshops
  [4, 0.23, 0.31, 0.21], // Gallery
  [2, 0.14, 0.53, 0.28], // Registration
]
const segments = 112
const sides = 18

function joinSeam(normals, first, last) {
  const average = new THREE.Vector3().fromBufferAttribute(normals, first)
    .add(new THREE.Vector3().fromBufferAttribute(normals, last)).normalize()
  normals.setXYZ(first, average.x, average.y, average.z)
  normals.setXYZ(last, average.x, average.y, average.z)
}

function centerAt(angle, [lobes, scallop, lift]) {
  const r = 1.06 + scallop * Math.cos(lobes * angle)
  return new THREE.Vector3(r * Math.cos(angle), r * Math.sin(angle), lift * Math.sin(lobes * angle))
}

function profileGeometry(geometry, profile) {
  const uv = geometry.attributes.uv
  const vertex = new THREE.Vector3()
  const axis = new THREE.Vector3(0, 0, 1)
  const positions = new Float32Array(uv.count * 3)

  for (let index = 0; index < uv.count; index++) {
    const angle = uv.getX(index) * Math.PI * 2
    const wrap = uv.getY(index) * Math.PI * 2
    const center = centerAt(angle, profile)
    const tangent = centerAt(angle + 0.001, profile).sub(center).normalize()
    const normal = new THREE.Vector3().crossVectors(axis, tangent).normalize()
    const binormal = new THREE.Vector3().crossVectors(tangent, normal)
    const twist = angle * 2
    vertex.copy(center)
      .addScaledVector(normal, Math.cos(wrap + twist) * profile[3])
      .addScaledVector(binormal, Math.sin(wrap + twist) * profile[3] * 0.62)
    vertex.toArray(positions, index * 3)
  }
  const position = new THREE.BufferAttribute(positions, 3)
  const current = geometry.clone()
  current.setAttribute('position', position)
  current.computeVertexNormals()
  const normals = current.attributes.normal.clone()
  const row = segments + 1
  for (let side = 0; side <= sides; side++) joinSeam(normals, side * row, side * row + segments)
  for (let segment = 0; segment <= segments; segment++) joinSeam(normals, segment, sides * row + segment)
  current.dispose()
  return { position, normals }
}

export function createChapterSculpture() {
  const geometry = new THREE.TorusGeometry(1, 0.2, sides, segments)
  const forms = sculptureProfiles.map((profile) => profileGeometry(geometry, profile))
  const [base, ...morphs] = forms
  geometry.setAttribute('position', base.position)
  geometry.setAttribute('normal', base.normals)
  geometry.morphAttributes.position = morphs.map(({ position }) => position)
  geometry.morphAttributes.normal = morphs.map(({ normals }) => normals)
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x60bdec,
    side: THREE.DoubleSide,
    metalness: 0.67,
    roughness: 0.23,
    clearcoat: 0.7,
    iridescence: 0.5,
    iridescenceThicknessRange: [180, 480],
    transparent: true,
    opacity: 0,
  })
  const sculpture = new THREE.Mesh(geometry, material)
  sculpture.frustumCulled = false
  return sculpture
}
