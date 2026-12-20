import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export default function ProjectScene({ variant, tint }: { variant: 'map' | 'workflow'; tint?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const turn = useRef<() => void>(() => {})
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const mount = frame.current
    if (!mount) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    let lost = false
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.set(4, 3, 7)
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    mount.appendChild(canvas)
    const controls = new OrbitControls(camera, canvas)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = false
    controls.touches.ONE = null
    canvas.style.touchAction = 'pan-y'
    const render = () => { if (!lost) renderer.render(scene, camera) }
    const grid = new THREE.GridHelper(8, 16, '#476250', '#293d33')
    grid.position.y = -1.2
    scene.add(grid)
    const group = new THREE.Group()
    scene.add(group)
    const map = variant === 'map'
    const nodes = (map ? [[0, 0.32, 0], [-1.7, 0.12, 0.8], [1.6, 0.3, 0.85], [1, 1.17, -1.35], [-1.15, .74, -1.25]] : [[-2.3, 0, 0], [-.9, .3, -.2], [.78, .65, .32], [2.3, .2, -.12]]).map(([x,y,z]) => new THREE.Vector3(x,y,z))
    const colors = map ? ['#e4f4db', '#c6ed9f', '#acdced', '#f2d5a0', '#dbc4f6'] : [tint ?? '#c6ed9f', tint ?? '#c6ed9f', tint ?? '#c6ed9f', tint ?? '#c6ed9f']
    const geometry = new THREE.IcosahedronGeometry(1, 0)
    const wires = new THREE.WireframeGeometry(geometry)
    const edges = new THREE.BufferGeometry().setFromPoints((map ? [[0,1],[0,2],[0,3],[0,4],[1,4],[3,2],[4,3]] : [[0,1],[1,2],[2,3]]).flatMap(([a,b]) => [nodes[a], nodes[b]]))
    const edgeMaterial = new THREE.LineBasicMaterial({ color:'#9cb3a4', transparent:true, opacity:.75 })
    group.add(new THREE.LineSegments(edges, edgeMaterial))
    const materials: (THREE.MeshBasicMaterial | THREE.LineBasicMaterial)[] = []
    nodes.forEach((pos, index) => {
      const solid = new THREE.MeshBasicMaterial({ color:colors[index], transparent:true, opacity:.22 })
      const wire = new THREE.LineBasicMaterial({ color:colors[index] })
      materials.push(solid, wire)
      const node = new THREE.Mesh(geometry, solid)
      node.position.copy(pos)
      node.scale.setScalar(map && index === 0 ? .58 : .36)
      node.add(new THREE.LineSegments(wires, wire))
      group.add(node)
    })
    const resize = () => {
      const { clientWidth, clientHeight } = mount
      if (!clientWidth || !clientHeight) return
      camera.aspect = clientWidth / clientHeight
      camera.position.setLength(camera.aspect < 1.6 ? 10.3 : 8.6)
      camera.updateProjectionMatrix()
      renderer.setSize(clientWidth, clientHeight)
      controls.update()
      render()
    }
    const observer = new ResizeObserver(resize)
    const onLost = (event: Event) => { event.preventDefault(); lost = true; setAvailable(false) }
    const onRestore = () => { lost = false; resize(); setAvailable(true) }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestore)
    observer.observe(mount)
    controls.addEventListener('change', render)
    turn.current = () => {
      if (lost) return
      group.rotation.y += Math.PI / 5
      render()
    }
    resize()
    const ready = requestAnimationFrame(() => { if (!lost) setAvailable(true) })
    return () => {
      cancelAnimationFrame(ready)
      observer.disconnect()
      controls.dispose()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestore)
      grid.geometry.dispose()
      const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material]
      gridMaterials.forEach(material => material.dispose())
      geometry.dispose(); wires.dispose(); edges.dispose(); edgeMaterial.dispose()
      materials.forEach(material => material.dispose())
      renderer.dispose()
      canvas.remove()
      turn.current = () => {}
    }
  }, [variant, tint])

  return <div className="project-scene">
    <div ref={frame} className="scene-frame">
      {!available && <svg viewBox="0 0 280 90" className="scene-fallback" fill="none" aria-hidden="true">
        <path d={variant === 'map' ? 'M44 62l70-42 52 51 68-33M44 62l122 9m-52-51 120 18' : 'M44 45h190'} stroke="currentColor"/>
        {(variant === 'map' ? [[44,62],[114,20],[166,71],[234,38]] : [[44,45],[108,45],[172,45],[234,45]]).map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="9" stroke="currentColor" fill="var(--panel)"/>)}
      </svg>}
    </div>
    {available && <button type="button" className="scene-button" onClick={() => turn.current()}>Rotate 3D view <span aria-hidden="true">↻</span></button>}
  </div>
}
