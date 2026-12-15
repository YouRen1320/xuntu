import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Line2 } from 'three/addons/lines/Line2.js'
import { LineGeometry } from 'three/addons/lines/LineGeometry.js'
import { LineMaterial } from 'three/addons/lines/LineMaterial.js'

const blue = 0x2063ed
const orange = 0xf47325

// Keep the map's pixel coordinates throughout. North is -Z, elevation is +Y.
function track(points, urgent) {
  const vertices = []
  const distances = []
  let length = 0
  for (const [x,z] of points) {
    const p = new THREE.Vector3(x,0,z)
    if (vertices.length) {
      const step = p.distanceTo(vertices.at(-1))
      if (step < .001) continue
      length += step
    }
    vertices.push(p)
    distances.push(length)
  }
  function at(distance) {
    const d = THREE.MathUtils.clamp(distance,0,length)
    if (d === 0) return vertices[0].clone()
    const i = distances.findIndex(value=>value>=d)
    return vertices[i-1].clone().lerp(vertices[i], (d - distances[i-1]) / (distances[i]-distances[i-1]))
  }
  return {vertices,length,at,urgent}
}

export function makeRoute(paths, nodes) {
  const tracks = nodes.slice(1).map((node,i) => track(
    paths[i]?.length>1 ? paths[i] : [nodes[i].xy,node.xy], node.urgent || nodes[i].urgent
  ))
  const group = new THREE.Group()
  // Draw the route as a map overlay so even a tall building cannot hide a stop.
  const ink = (color,linewidth) => new LineMaterial({color,linewidth,depthTest:false,depthWrite:false})
  const outline = ink(0xffffff,10)
  const ordinary = ink(blue,6)
  const urgent = ink(orange,6)
  for (const t of tracks) {
    if (!t.length) continue
    const geometry = new LineGeometry().setPositions(t.vertices.flatMap(p=>p.toArray()))
    for (const material of [outline,t.urgent ? urgent : ordinary]) {
      const line = new Line2(geometry,material)
      line.renderOrder = material===outline ? 1 : t.urgent ? 3 : 2
      line.frustumCulled = false
      group.add(line)
    }
  }
  const arrows = new THREE.Group()
  group.add(arrows)
  function layout(unit, small) {
    outline.linewidth = small ? 7 : 10
    ordinary.linewidth = urgent.linewidth = small ? 4.5 : 6.5
    arrows.children[0]?.geometry.dispose()
    arrows.clear()
    const positions = []
    for (const t of tracks) {
      const count = Math.floor(t.length / (95*unit))
      const size = unit * (small ? 3.6 : 5)
      for (let i=0;i<count;i++) {
        const d = t.length * (i+.5)/count
        const p = t.at(d)
        const dir = t.at(d+size).sub(t.at(d-size)).normalize().multiplyScalar(size)
        const side = new THREE.Vector3(-dir.z,0,dir.x)
        for (const sign of [-1,1]) {
          const tip = p.clone().addScaledVector(dir,.72)
          const tail = p.clone().addScaledVector(dir,-.6).addScaledVector(side,.59*sign)
          const inner = p.clone().addScaledVector(dir,-.12)
          positions.push(...tip.toArray(),...tail.toArray(),...inner.toArray())
        }
      }
    }
    if (!positions.length) return
    const g = new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
    const tips = new THREE.Mesh(g, arrowPaint)
    tips.renderOrder = 4
    arrows.add(tips)
  }
  const arrowPaint = new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,depthTest:false,depthWrite:false})
  function drive(car,leg,fraction,scale) {
    const t = tracks[THREE.MathUtils.clamp(leg,0,tracks.length-1)]
    car.visible = Boolean(t)
    if (!t) return
    const d = leg>=tracks.length ? t.length : t.length*fraction
    const dir = t.at(d+.24*scale).sub(t.at(d-.24*scale))
    car.position.copy(t.at(d))
    car.rotation.y = -Math.atan2(dir.z,dir.x)
    car.scale.setScalar(scale)
  }
  return {group,layout,drive}
}

// Compact service van, front towards +X. Dimensioned in local vehicle units.
export function makeVan() {
  const van = new THREE.Group()
  const paint = new THREE.MeshStandardMaterial({color:0xfafcff,roughness:.42})
  const stripe = new THREE.MeshStandardMaterial({color:0x1164fb,roughness:.44})
  const dark = new THREE.MeshStandardMaterial({color:0x17263c})
  const glass = new THREE.MeshStandardMaterial({color:0x284864,roughness:.21})
  const amber = new THREE.MeshBasicMaterial({color:0xff970e})
  const red = new THREE.MeshBasicMaterial({color:0xfe4435})
  const lamp = new THREE.MeshBasicMaterial({color:0xfff6bc})
  function part(geometry,material,x,y,z) {
    const m = new THREE.Mesh(geometry,material)
    m.position.set(x,y,z)
    van.add(m)
    return m
  }
  function box(material,x,y,z,w,h,d,r=.04) {
    return part(new RoundedBoxGeometry(w,h,d,2,r),material,x,y,z)
  }
  const shadow = part(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({
    color:0x19355a, transparent:true, opacity:.34
  }),.03,.01,.06)
  shadow.rotation.x = -Math.PI/2
  shadow.scale.set(2.67,1.33,1)
  box(dark,0,.48,0,4.86,.45,2.02,.13)
  box(stripe,0,.91,0,5,.82,2.18,.19)
  box(paint,0,1.22,0,4.96,.51,2.14,.16)
  const cabin = box(glass,-.28,1.82,0,4.11,1.21,2.04,.21)
  const coords = cabin.geometry.attributes.position
  for (let i=0;i<coords.count;i++) {
    const f = coords.getY(i)+.61
    if (coords.getX(i)>0) coords.setX(i,coords.getX(i)-f*.5)
    coords.setZ(i,coords.getZ(i)*(1-f*.075))
  }
  cabin.geometry.computeVertexNormals()
  box(paint,-.54,2.36,0,3.44,.25,1.91,.12)
  box(stripe,-.55,2.49,0,1.37,.08,1.84)
  box(dark,-.01,2.6,0,.45,.17,1.63)
  box(amber,-.01,2.74,0,.41,.22,1.48,.08)
  box(dark,2.49,.91,0,.1,.37,.98)
  for (const side of [-1,1]) {
    box(paint,-.44,1.84,side*.98,.16,.94,.11)
    box(paint,-2.16,1.84,side*.94,.23,.97,.16)
    box(lamp,2.47,1.17,side*.74,.15,.27,.53,.08)
    box(red,-2.45,1.14,side*.83,.16,.5,.32,.07)
    box(dark,1.32,1.51,side*1.12,.24,.21,.26)
    for (const x of [-1.56,1.57]) {
      part(new THREE.CylinderGeometry(.48,.48,.34,24),dark,x,.48,side*1.014).rotation.x = Math.PI/2
      part(new THREE.CylinderGeometry(.245,.245,.36,16),paint,x,.48,side*1.02).rotation.x = Math.PI/2
    }
  }
  return van
}
