<script setup>
import { computed, ref, watch, onUnmounted } from 'vue'
import { Play, Pause, RotateCcw, LocateFixed, Minus, Plus } from 'lucide-vue-next'
import Scene3D from './Scene3D.vue'
import { mapSize, mapUrl, point, track } from './geography'
import { nameOf, start } from './stations'
import { clock } from './plan'
import features from './city.json'

const props = defineProps(['plan','selected'])
const emit = defineEmits(['unsupported','select'])
const scene = ref()
const playing = ref(false)
const minute = ref(start)
const nodes = computed(()=>[{id:'depot',arrival:start,end:start}, ...props.plan.stops]
  .map(s=>({...s,name:nameOf(s.id),xy:point(s.id)})))
const paths = computed(()=>props.plan.stops.map((s,i)=>track(nodes.value[i].id,s.id)))
const step = computed(()=>{
  const stops = props.plan.stops
  const i = stops.findIndex(s=>minute.value<s.end)
  const leg = i===-1 ? stops.length-1 : i
  const stop = stops[leg]
  const elapsed = minute.value-nodes.value[leg].end
  const fraction = Math.min(1,Math.max(0,elapsed/stop.minutes))
  const title = i===-1?'巡检结束':(fraction<1?'前往':'作业中 · ')+nameOf(stop.id)
  return { leg, fraction, stop, title }
})
let frame, prev
function halt(){
  cancelAnimationFrame(frame)
  playing.value=false
}
function tick(now) {
  minute.value=Math.min(props.plan.end,minute.value+Math.min(250,now-prev)*.01)
  prev=now
  if(minute.value>=props.plan.end)halt()
  else frame=requestAnimationFrame(tick)
}
function toggle(){
  if(playing.value)return halt()
  if(minute.value>=props.plan.end)minute.value=start
  playing.value=true
  prev=performance.now()
  frame=requestAnimationFrame(tick)
}
function reset(){halt();minute.value=start}
watch(()=>props.plan,reset)
watch(()=>props.selected,id=>{
  if (!id) return
  const station=nodes.value.find(n=>n.id===id)
  if(station){halt();minute.value=station.arrival}
})
onUnmounted(halt)
</script>

<template>
  <Scene3D ref="scene" :map-url="mapUrl" :map-size="mapSize" :features="features"
    :nodes="nodes" :paths="paths" :leg="step.leg" :fraction="step.fraction"
    :show-controls="false" :selected="selected" @select="id=>emit('select',id)" @unsupported="emit('unsupported')"/>
  <div class="zoom-tools">
    <button title="放大" aria-label="放大" @click="scene.change(1.3)"><Plus/></button>
    <button title="缩小" aria-label="缩小" @click="scene.change(.77)"><Minus/></button>
    <button aria-label="全程视图" title="全程视图" @click="scene.fit()"><LocateFixed/></button>
  </div>
  <div class="playback">
    <button class="play" :aria-label="playing?'暂停推演':'播放推演'" @click="toggle">
      <Pause v-if="playing" :size="16" fill="currentColor"/><Play v-else :size="16" fill="currentColor"/>
    </button>
    <div class="playbody">
      <div class="playtitle">
        <b>{{ clock(Math.floor(minute)) }}</b> {{ step.title }}
        <strong v-if="step.stop.late" class="red">晚 {{step.stop.late}} 分钟</strong>
      </div>
      <input v-model.number="minute" type="range" aria-label="推演时间" :min="start" :max="plan.end" step=".01" @input="halt">
    </div>
    <button aria-label="从头开始" title="从头开始" @click="reset"><RotateCcw/></button>
  </div>
</template>

<style scoped>
.playback{position:absolute;top:18px;left:50%;transform:translateX(-50%);padding:9px 14px;width:clamp(310px,36%,418px);box-shadow:var(--shadow);background:#fffffff5;z-index:5;border-radius:9px;display:flex;gap:12px;align-items:center}
.playbody{flex:1;min-width:0;display:grid}
.playtitle{display:flex;gap:7px;align-items:baseline;font-size:12px;white-space:nowrap}
.playtitle b{font-size:15px}
.playtitle strong{margin-left:auto}
.play{background:var(--blue);color:white;border-radius:50%;width:34px;height:34px;flex-shrink:0}
.play:hover{color:white;background:#134bbd}
input{width:100%;margin:2px 0 0;height:13px;accent-color:var(--blue);cursor:pointer}
@media(min-width:801px) and (max-width:1160px){.playback{top:71px;left:20px;transform:none;padding:6px 10px}}
@media(max-width:800px){
.playback{top:auto;bottom:21px;padding:6px 10px;left:9px;transform:none;width:calc(100% - 18px);gap:8px}
.zoom-tools{display:none}
}
</style>
