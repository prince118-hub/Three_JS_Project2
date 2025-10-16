import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

// Group
const group = new THREE.Group()
scene.add(group)

// Icosahedron 1 – red
const geometry1 = new THREE.IcosahedronGeometry(1, 0)
const material1 = new THREE.MeshStandardMaterial({ color: 0xff5555, flatShading: true })
const shape1 = new THREE.Mesh(geometry1, material1)
shape1.position.x = -2
group.add(shape1)

// Icosahedron 2 – green
const geometry2 = new THREE.IcosahedronGeometry(1, 0)
const material2 = new THREE.MeshStandardMaterial({ color: 0x55ff55, flatShading: true })
const shape2 = new THREE.Mesh(geometry2, material2)
group.add(shape2)

// Icosahedron 3 – blue
const geometry3 = new THREE.IcosahedronGeometry(1, 0)
const material3 = new THREE.MeshStandardMaterial({ color: 0x5555ff, flatShading: true })
const shape3 = new THREE.Mesh(geometry3, material3)
shape3.position.x = 2
group.add(shape3)

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
scene.add(ambientLight)

const pointLight = new THREE.PointLight(0xffffff, 1)
pointLight.position.set(5, 5, 5)
scene.add(pointLight)

// Sizes
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 6
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearColor(0x000000, 1)

// Handle window resize
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Fullscreen toggle (double-click)
window.addEventListener('dblclick', () => {
  const fullscreenElement = document.fullscreenElement || document.webkitFullscreenElement
  if (!fullscreenElement) {
    if (canvas.requestFullscreen) {
      canvas.requestFullscreen()
    } else if (canvas.webkitRequestFullscreen) {
      canvas.webkitRequestFullscreen()
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen()
    }
  }
})

// Animation
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Rotate the whole group
  group.rotation.y = elapsedTime * 0.8
  group.rotation.x = Math.sin(elapsedTime * 0.3) * 0.8
  group.rotation.z = Math.cos(elapsedTime * 0.3) * 0.8

  // Rotate each shape individually
  shape1.rotation.y = elapsedTime * 1.2
  shape2.rotation.y = elapsedTime * 1.2
  shape3.rotation.y = elapsedTime * 1.2

  controls.update()
  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
