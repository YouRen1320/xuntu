<script setup>
import { computed, onMounted, onUnmounted, ref, shallowRef, watch, nextTick } from 'vue'
import { select } from 'd3-selection'
import { zoom, zoomIdentity } from 'd3-zoom'
import { LocateFixed, Minus, Plus, Navigation2, Zap } from 'lucide-vue-next'
import { defineAsyncComponent } from 'vue'
import { point, track, mapSize, mapUrl } from './geography.js'
import { Box, Map as FlatMap } from 'lucide-vue-next'
import { nameOf, start } from './stations'
import { clock } from './plan'

const props = defineProps(['plan', 'selected', 'original', 'compare', 'applied', 'focusId', 'compact'])
const emit = defineEmits(['select','switch'])
const surface = ref()
const viewport = shallowRef(zoomIdentity)
const size = ref({w:0,h:0})
let observer, behavior
const view3d = ref(new URLSearchParams(location.search).get('view') === '3d')
const unavailable = ref(false)
const Playback = defineAsyncComponent(() => import('./Playback.vue'))
function fit() {
  if (!surface.value || !surface.value.clientWidth) return
  const { clientWidth:w, clientHeight:h } = surface.value
  size.value = { w, h }
  const ids = ['depot', ...props.original.stops.map(s => s.id)]
  if (props.focusId) ids.push(props.focusId)
  const points = ids.map(point)
  const xs = points.map(p => p[0]), ys = points.map(p => p[1])
  const x = Math.min(...xs), y = Math.min(...ys)
  const width = Math.max(...xs)-x, height = Math.max(...ys)-y
  const bottom = props.compact ? 46 : 231
  const top = props.compact ? 96 : 100
  const area = Math.max(h - bottom - top, 125)
  const scale = Math.min((w - (w > 600 ? 218 : 116)) / width, area / height, .58)
  const minimum = Math.max(w/mapSize[0],h/mapSize[1])
  const k = Math.max(minimum,scale)
  behavior.scaleExtent([minimum,1.45]).translateExtent([[0,0],[mapSize[0],mapSize[1]]])
  const tx = Math.min(0,Math.max(w-mapSize[0]*k,(w - width*k)/2-x*k))
  const ty = Math.min(0,Math.max(h-mapSize[1]*k,top+(area-height*k)/2-y*k))
  select(surface.value).call(behavior.transform,zoomIdentity.translate(tx,ty).scale(k))
}
function change(factor) { select(surface.value).call(behavior.scaleBy,factor) }
onMounted(() => {
  behavior=zoom().filter(e => !e.target.closest('button,a') && !e.button)
    .on('zoom',e=>{ viewport.value=e.transform })
  select(surface.value).call(behavior)
  observer = new ResizeObserver(fit)
  observer.observe(surface.value)
  fit()
})
onUnmounted(()=>observer?.disconnect())
watch(()=>props.focusId,()=>nextTick(fit))

const pin = id => viewport.value.apply(point(id))
const stops = computed(()=>[{id:'depot',arrival:start}, ...props.plan.stops])
const markers = computed(()=>{
  const placed = []
  const pins = stops.value.map((s,i)=>({...s,i,xy:pin(s.id)}))
  const w = size.value.w
  for(const p of pins){
    const [x,y]=p.xy
    const wide = !props.compact
    const length = nameOf(p.id).length*(wide?13:11)+(wide?66:14)
    const options = [[-length/2,-56],[22,-14],[-length-22,-14],[-length/2,23],[-18,-53],[-length+18,-53]]
    let loc = null
    for(const [dx,dy] of options){
      const a=x+dx,b=y+dy
      if(a<4||b<4||a+length>w-4)continue
      if(placed.some(([l,t,r])=>a<r+3&&a+length>l-3&&Math.abs(t-b)<34))continue
      if(pins.some(q=>q!==p&&q.xy[0]>a-18&&q.xy[0]<a+length+18&&Math.abs(q.xy[1]-b-14)<32))continue
      if(b<60 && (a<206 || a+length>w-126))continue
      if(!props.compact && b<215 && a+length>w-68)continue
      loc={left:dx+'px',top:dy+'px'}
      placed.push([a,b,a+length])
      break
    }
    p.label=loc
  }
  return pins
})
function toPath(a,b) {
  const poly = track(a,b).map(p=>viewport.value.apply(p))
  return 'M'+poly.map(([x,y])=>x.toFixed(1)+','+y.toFixed(1)).join(' L')
}
const edges = computed(()=>stops.value.slice(1).map((s,i)=>{
  const prev = stops.value[i]
  const line = track(prev.id,s.id)
  const mid = Math.floor(line.length / 2)
  const [x,y]=viewport.value.apply(line[mid])
  const [ax,ay]=line[mid-1], [bx,by]=line[mid+1]
  return { id:s.id, active:s.urgent||prev.urgent, path:toPath(prev.id,s.id),
    angle:Math.atan2(by-ay,bx-ax)*180/Math.PI, x,y,
    long:Math.hypot(...pin(s.id).map((v,idx)=>v-pin(prev.id)[idx]))>76 }
}))
const replaced = computed(()=>{
  const i=props.plan.stops.findIndex(s=>s.urgent)
  if(i<0 || i===props.plan.stops.length-1)return null
  return toPath(stops.value[i].id,stops.value[i+2].id)
})
</script>

<template>
  <section class="map" aria-label="马鞍山软件园巡检路线示意图">
    <div v-show="!view3d" ref="surface" class="surface" @click.self="emit('select',null)">
      <img class="basemap" draggable="false" :src="mapUrl" alt=""
        :style="{transform:'translate('+viewport.x+'px,'+viewport.y+'px) scale('+viewport.k+')'}">
      <svg class="lines" stroke-linejoin="round" width="100%" height="100%" aria-hidden="true">
        <path v-if="replaced" :d="replaced" fill="none" stroke="#73829d" stroke-width="4" stroke-dasharray="7 7"/>
        <g v-for="e in edges" :key="e.id" fill="none" stroke-linecap="round">
          <path :d="e.path" stroke="white" stroke-width="10"/>
          <path :d="e.path" :stroke="e.active?'#ed682e':'#2a66ed'" stroke-width="6"/>
          <path v-if="e.long" :transform="'translate('+e.x+' '+e.y+') rotate('+e.angle+')'" d="M-3 -4L2 0L-3 4" stroke="white" stroke-width="2.5"/>
        </g>
      </svg>
      <button v-for="m in markers" :key="m.id" :class="['pin',{current:m.id===selected,rush:m.urgent,origin:!m.i}]"
        :aria-label="nameOf(m.id)+' '+clock(m.arrival)" :aria-pressed="m.id===selected"
        :style="{left:m.xy[0]+'px',top:m.xy[1]+'px'}" @click.stop="emit('select',m.id)">
        <Zap v-if="m.urgent" :size="16" fill="currentColor"/>
        <Navigation2 v-else-if="!m.i" :size="17" fill="currentColor" style="transform:rotate(48deg)"/>
        <template v-else>{{ m.i }}</template>
        <span v-if="m.label || m.id===selected" :style="m.label||{top:'-55px',left:'-44px'}" class="pin-label">
          {{ nameOf(m.id) }} <strong>{{clock(m.arrival)}}</strong>
        </span>
      </button>
    </div>
    <Playback v-if="view3d" :plan="plan" :selected="selected" @select="id=>emit('select',id)" @unsupported="view3d=false;unavailable=true"/>
    <nav v-if="compare" class="map-bar segmented" aria-label="路线切换">
      <button :aria-pressed="plan===original" @click="emit('switch',false)">原路线</button>
      <button :aria-pressed="plan!==original" @click="emit('switch',true)">{{applied?'当前路线':'插单方案'}}</button>
    </nav>
    <div v-else-if="!view3d" class="map-bar legend"><i/> 巡检路线 <span/> <Navigation2 :size="14" fill="currentColor"/> 出发点</div>
    <button class="dimension" :disabled="unavailable" @click="view3d=!view3d">
      <FlatMap v-if="view3d"/><Box v-else/>{{ unavailable?'设备不支持 3D':view3d?'2D 地图':'3D 推演' }}
    </button>
    <div v-if="!view3d" class="zoom-tools">
      <button title="放大" aria-label="放大" @click="change(1.3)"><Plus/></button>
      <button title="缩小" aria-label="缩小" @click="change(.77)"><Minus/></button>
      <button title="全程视图" aria-label="全程视图" @click="fit"><LocateFixed/></button>
    </div>
    <div class="attribution">路线示意 · <a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a>
      <a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
    </div>
  </section>
</template>
