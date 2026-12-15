<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { LocateFixed, Minus, Navigation2, Plus, Zap } from 'lucide-vue-next'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { makeCity } from './scene/city'
import { makeRoute, makeVan } from './scene/route'
import { clock } from './plan'

const props = defineProps({
  paths: { type: Array, required: true },
  nodes: { type: Array, required: true },
  leg: { type: Number, default: 0 },
  fraction: { type: Number, default: 0 },
  mapUrl: { type: String, required: true },
  mapSize: { type: Array, required: true },
  features: { type: Object, default: () => ({}) },
  selected: String,
  showControls: { type: Boolean, default: true }
})
const emit = defineEmits(['unsupported','select'])
const surface = ref()
const pins = new Map()
const scene = new THREE.Scene()
const vehicles = new THREE.Scene()
const camera = new THREE.OrthographicCamera()
const compact = window.matchMedia('(max-width: 800px)')
let renderer, controls, observer, image, city, route, car, frame
let width = 0, height = 0, bottom = 0, unit = 1, zoom = 1
const eta = value => Number.isFinite(value) ? clock(value) : value

// Center the projected path in the part of the map above the desktop composer.
function fit() {
  if (!renderer || !route) return
  width = surface.value.clientWidth
  height = surface.value.clientHeight
  if (!width || !height) return
  const small = compact.matches
  const top = small ? 104 : 119
  bottom = small ? 88 : 215
  const availableWidth = Math.max(135,width-(small ? 80 : 165))
  const availableHeight = Math.max(90,height-top-bottom)
  const points = [...props.nodes.map(n=>n.xy), ...props.paths.flat()]
  const polar = Math.PI*.28
  const pitch = Math.cos(polar)
  let best
  for (const angle of [-18,18,-32,32,0]) {
    const bearing = angle*Math.PI/180
    const c = Math.cos(bearing), s = Math.sin(bearing)
    const bounds = new THREE.Box2()
    for (const [x,z] of points) {
      bounds.expandByPoint(new THREE.Vector2(c*x-s*z,s*x+c*z))
    }
    const size = bounds.getSize(new THREE.Vector2())
    const center = bounds.getCenter(new THREE.Vector2())
    const resolution = Math.max(size.x/availableWidth,size.y*pitch/availableHeight,
      Math.min(...props.mapSize)/Math.max(width,height)*.17)
    const score = resolution*(angle===0 ? 1.15 : Math.abs(angle)>20 ? 1.06 : 1)
    if (!best || score<best.score) {
      best = {score,resolution,bearing,x:c*center.x+s*center.y,z:c*center.y-s*center.x}
    }
  }
  unit = best.resolution
  const range = Math.max(...props.mapSize)*2
  controls.target.set(best.x,0,best.z)
  camera.position.setFromSphericalCoords(range,polar,best.bearing).add(controls.target)
  camera.left = -width*unit/2
  camera.right = width*unit/2
  camera.top = height*unit/2
  camera.bottom = -height*unit/2
  camera.far = 4*range
  camera.zoom = 1
  camera.setViewOffset(width,height,0,(bottom-top)/2,width,height)
  renderer.setSize(width,height,false)
  controls.update()
  zoom = 1
  route.layout(unit,small)
  invalidate()
}
function change(factor) {
  camera.zoom = THREE.MathUtils.clamp(camera.zoom*factor,controls.minZoom,controls.maxZoom)
  camera.updateProjectionMatrix()
  invalidate()
}
defineExpose({fit,reset:fit,change})

function project(point) {
  const p = point.clone().project(camera)
  return [(p.x+1)*width/2,(1-p.y)*height/2]
}
function updateLabels() {
  const small = compact.matches
  const [cx,cy] = project(car.position)
  const placed = []
  const labels = []
  const stops = props.nodes.map((n,i)=>{
    const [x,y] = project(new THREE.Vector3(n.xy[0],0,n.xy[1]))
    const priority = n.id===props.selected ? 6 : i===props.leg+1 ? 5 : n.late ? 4 : n.urgent ? 3 : i===props.leg ? 2 : 1
    return {x,y,n,i,priority}
  }).sort((a,b)=>b.priority-a.priority)
  const overlaps = (x,y,w,h) => placed.some(([l,t,r,b])=>x<r+3 && x+w>l-3 && y<b+3 && y+h>t-3)
  const carSize = (small ? 18 : 26) * Math.sqrt(camera.zoom)
  placed.push([cx-carSize,cy-carSize*1.28,cx+carSize,cy+carSize*.67])
  if (small) {
    placed.push([width-120,0,width,55])
    if (props.showControls) placed.push([width-120,height-62,width,height])
  } else {
    placed.push([width-69,0,width,198])
    if (window.innerWidth<=1160) placed.push([14,65,336,132])
    else placed.push([width/2-211,10,width/2+211,83])
  }
  for (const {x,y,n,priority} of stops) {
    const pin = pins.get(n.id)
    if (!pin) continue
    pin.hidden = x<0 || x>width || y<0 || y>height
    if (pin.hidden) continue
    const radius = small ? 12 : 14
    const up = [24,46,64,84,107].find(d=>!overlaps(x-radius,y-d-radius,2*radius,2*radius)) || 24
    const py = y-up
    pin.style.transform = 'translate('+x+'px,'+py+'px)'
    const trim = Math.abs(x-cx)<carSize && y>cy-carSize && y-up<cy+carSize*.67
    pin.style.setProperty('--stem',(trim ? Math.max(0,cy-py-carSize*1.24) : up)+'px')
    pin.style.zIndex = priority
    placed.push([x-radius,py-radius,x+radius,py+radius])
    labels.push({x,y:py,pin,priority})
  }
  for (const {x,y,pin,priority} of labels) {
    const label = pin.querySelector('.stop-name')
    const w = label.offsetWidth, h = label.offsetHeight
    const options = [[-w/2,-h-19],[19,-h/2],[-w-19,-h/2],[-16,-h-19],[16-w,-h-19],[-w/2,19]]
    const pos = options.find(([dx,dy])=>{
      const a = x+dx, b = y+dy
      if (a<4 || b<50 || a+w>width-4 || b+h>height-bottom+22) return false
      return !overlaps(a,b,w,h)
    })
    label.style.visibility = pos || priority>=5 ? 'visible' : 'hidden'
    if (label.style.visibility==='hidden') continue
    const [dx,dy] = pos || [Math.max(4-x,Math.min(width-4-x-w,-w/2)),y>h+69 ? -h-19 : 19]
    label.style.transform = 'translate('+dx+'px,'+dy+'px)'
    placed.push([x+dx,y+dy,x+dx+w,y+dy+h])
  }
}
function render() {
  frame = null
  if (!renderer || !route || !width || !height) return
  if (Math.abs(zoom-camera.zoom)>.1*zoom) {
    zoom = camera.zoom
    route.layout(unit/zoom,compact.matches)
  }
  route.drive(car,props.leg,props.fraction,unit*(compact.matches ? 7.1 : 9.6)/Math.sqrt(camera.zoom))
  renderer.clear()
  renderer.render(scene,camera)
  renderer.clearDepth()
  renderer.render(vehicles,camera)
  updateLabels()
}
function invalidate() {
  if (!frame && renderer) frame = requestAnimationFrame(render)
}
function release(object) {
  object?.removeFromParent()
  object?.traverse(o=>{
    o.geometry?.dispose()
    o.material?.map?.dispose()
    o.material?.dispose()
    if (o.isInstancedMesh) o.dispose()
  })
}
function refreshCity() {
  if (!renderer || !image?.naturalWidth || !width) return
  const next = makeCity(image,props,unit,renderer)
  release(city)
  scene.add(city=next)
  invalidate()
}
function loadMap() {
  const sheet = new Image()
  image = sheet
  sheet.onload = () => { if (sheet===image) refreshCity() }
  sheet.onerror = () => { if (sheet===image) emit('unsupported') }
  sheet.src = props.mapUrl
}
function refreshRoute() {
  if (!renderer) return
  release(route?.group)
  route = makeRoute(props.paths,props.nodes)
  scene.add(route.group)
  fit()
  if (!props.features?.buildings?.length) refreshCity()
}
function unsupported() { emit('unsupported') }

onMounted(()=>{
  const canvas = surface.value.querySelector('canvas')
  const context = canvas.getContext('webgl2',{antialias:true,alpha:false})
  if (!context) return unsupported()
  try {
    renderer = new THREE.WebGLRenderer({canvas,context,antialias:true})
  } catch {
    return unsupported()
  }
  renderer.autoClear = false
  renderer.setClearColor(0xe3edf2)
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
  controls = new OrbitControls(camera,canvas)
  controls.minZoom = .62
  controls.maxZoom = 5
  controls.minPolarAngle = .1
  controls.maxPolarAngle = Math.PI*.385
  controls.screenSpacePanning = false
  controls.addEventListener('change',invalidate)
  for (const world of [scene,vehicles]) {
    const sun = new THREE.DirectionalLight(0xfffaf0,2.2)
    sun.position.set(-6,9,-4)
    world.add(new THREE.HemisphereLight(0xf6fcff,0xb8cce2,2.05),sun)
  }
  vehicles.add(car=makeVan())
  refreshRoute()
  loadMap()
  observer = new ResizeObserver(()=>{
    fit()
    if (!city) refreshCity()
  })
  observer.observe(surface.value)
  compact.addEventListener('change',fit)
})
watch(()=>props.mapUrl,loadMap)
watch(()=>props.features,refreshCity)
watch(()=>JSON.stringify([props.paths,props.nodes.map(n=>[n.id,n.xy,n.urgent]),props.mapSize]),refreshRoute)
watch(()=>[props.fraction,props.leg,props.selected,props.nodes],invalidate,{flush:'post'})
onBeforeUnmount(()=>{
  compact.removeEventListener('change',fit)
  observer?.disconnect()
  controls?.dispose()
  cancelAnimationFrame(frame)
  release(scene)
  release(vehicles)
  renderer?.dispose()
  image = renderer = null
})
</script>

<template>
  <div ref="surface" class="scene-3d">
    <canvas aria-label="三维巡检路线，拖动旋转，滚轮缩放，按住右键拖动平移，双击重置视角"
      @dblclick="fit" @webglcontextlost="unsupported"/>
    <div v-for="(node,i) in nodes" :key="node.id"
      :ref="el=>el ? pins.set(node.id,el) : pins.delete(node.id)" class="stop-stem"
      :class="{rush:node.urgent,late:node.late>0,active:node.id===selected || i===leg+1,origin:i===0}">
      <button type="button" class="stop-pin" :aria-label="node.name+' '+eta(node.arrival)"
        :aria-pressed="node.id===selected" @click.stop="emit('select',node.id)">
        <Navigation2 v-if="!i" fill="currentColor"/>
        <Zap v-else-if="node.urgent" fill="currentColor"/>
        <template v-else>{{i}}</template>
        <span class="stop-name">{{node.name}} <b>{{eta(node.arrival)}}</b>
          <em v-if="node.late>0">超时 {{node.late}} 分钟</em>
        </span>
      </button>
    </div>
    <div v-if="showControls" class="zoom-tools">
      <button type="button" title="放大" aria-label="放大" @click="change(1.3)"><Plus/></button>
      <button type="button" title="缩小" aria-label="缩小" @click="change(1/1.3)"><Minus/></button>
      <button type="button" title="重置视角" aria-label="重置视角" @click="fit"><LocateFixed/></button>
    </div>
  </div>
</template>

<style scoped>
.scene-3d { position:absolute; inset:0; overflow:hidden; isolation:isolate; background:#e3edf2 }
canvas { display:block; width:100%; height:100%; cursor:grab; touch-action:none }
canvas:active { cursor:grabbing }
.stop-stem { --ink:#2063ed; --size:28px; position:absolute; left:0; top:0; pointer-events:none }
.stop-stem[hidden] { display:none }
.origin { --ink:#223954 }
.rush { --ink:#eb671c }
.late { --ink:#ce392f }
.stop-stem::before { content:""; position:absolute; left:-1px; width:2px; height:var(--stem); background:var(--ink); box-shadow:0 0 0 1px #ffffffc9 }
.stop-pin { position:absolute; left:calc(var(--size)*-.5); top:calc(var(--size)*-.5);
  width:var(--size); height:var(--size); border-radius:50%; pointer-events:auto;
  background:var(--ink); color:white; font-weight:750; font-size:13px; line-height:1;
  box-shadow:0 0 0 2px white,0 3px 9px #17405b4d }
.stop-pin:hover { color:white; filter:brightness(1.06) }
.active .stop-pin { box-shadow:0 0 0 3px white,0 0 0 5px var(--ink),0 4px 10px #17405b59 }
.stop-name { position:absolute; left:50%; top:50%; width:max-content; visibility:hidden;
  border-radius:6px; padding:7px 9px; background:#fffe; color:#122947; white-space:nowrap;
  font-size:13px; font-weight:650; box-shadow:0 2px 9px #223c6329; font-variant-numeric:tabular-nums }
.stop-name b { color:var(--ink); margin-left:3px }
.stop-name em { display:block; margin-top:5px; font-size:12px; color:#c33128; font-style:normal }
.zoom-tools { z-index:8 }
@media(max-width:800px) {
  .stop-stem { --size:22px }
  .stop-pin { font-size:11px }
  .stop-pin svg { width:14px; height:14px }
  .stop-name { padding:6px; font-size:11px }
  .stop-name em { font-size:11px }
  .stop-stem:not(.active):not(.late):not(.rush) .stop-name b { display:none }
}
</style>
