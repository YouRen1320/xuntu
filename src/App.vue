<script setup>
import { ref, computed, shallowRef, nextTick, onUnmounted } from 'vue'
import { Route, MapPin, RotateCcw, Navigation2, Check, TriangleAlert, CarFront, Clock3, Zap, ListOrdered, GitBranch, ArrowRight, Download, CircleHelp, X, Undo2, LoaderCircle, PencilLine, Waypoints, CheckCheck, ChevronRight, MapPinned } from 'lucide-vue-next'
import RouteMap from './RouteMap.vue'
import { clock, compareOrder, parseOrder, itinerary } from './plan'
import { nameOf, baseJobs, extra, start } from './stations'
import { sample } from './sample'

const examples = [
  ['顺路加单', '市图书馆加一单，15:30 前到，处理 20 分钟'],
  ['时间冲突', '采石矶景区临时抢修，14:45 前到，处理 25 分钟'],
  ['地点重名', '图书馆有急单，下午两点前到，处理 20 分钟']
]
const input = ref(examples[0][1])
const compactQuery = matchMedia('(max-width: 800px)')
const compact = ref(compactQuery.matches)
const updateCompact = () => { compact.value = compactQuery.matches }
compactQuery.addEventListener('change', updateCompact)
onUnmounted(() => compactQuery.removeEventListener('change', updateCompact))
const selected = ref(null)
const problems = ref(null)
const applied = ref(false)
const busy = ref(false)
const proposed = ref(false)
const online = ref(false)
const hasKey = __HAS_ROUTER__
const comparison = shallowRef(null)
const samplePlan = itinerary(baseJobs, sample)
const original = computed(() => comparison.value?.original || samplePlan)
const pick = ref(0)
const candidate = computed(() => comparison.value?.variants[pick.value])
const plan = computed(() => proposed.value && candidate.value ? candidate.value : original.value)
const modal = ref()
const textBox = ref()
const timeline = ref()
const dialog = ref('')
const heading = computed(() => !comparison.value ? '今日巡检' : !proposed.value ? '原路线' : applied.value ? '已更新路线' : '插单预演')
const status = computed(() => {
  const p = candidate.value
  if (!p) return ''
  if (applied.value) return '已加入今日巡检'
  if (p.urgent.late) return '急单将晚到 ' + p.urgent.late + ' 分钟'
  if (p.late.length) return p.late.length + ' 个巡检点会超时'
  return '可以接单，全部准时'
})
const summary = computed(() => {
  const p = candidate.value
  if (!p) return ''
  const prev = nameOf(p.stops[p.index - 1]?.id || 'depot')
  if (p.urgent.late) return '预计 ' + clock(p.urgent.arrival) + ' 到达' + nameOf(p.urgent.id) + '，建议转派或调整时限。'
  if (p.late.length) return '建议改约' + p.late.map(s => nameOf(s.id) + '至 ' + clock(s.arrival)).join('、') + '。'
  return '从' + prev + '前往' + nameOf(p.urgent.id) + '，预计 ' + clock(p.urgent.arrival) + ' 到达。'
})
const signed = n => (n>0?'+':'')+Number(n.toFixed(1))
const rowDelta = s => s.arrival - original.value.stops.find(o=>o.id===s.id)?.arrival
const displayInput = () => { textBox.value?.focus(); textBox.value?.select() }
function setText(text) { problems.value=null;input.value=text }
function chooseSite(id) {
  if (problems.value?.error) setText(nameOf(id) + '，16:00 前到，处理 20 分钟')
  else {
    const order = parseOrder(input.value.replace('图书馆', nameOf(id)))
    if (order.id === id) setText(input.value.replace('图书馆',nameOf(id)))
    else setText(nameOf(id)+'，16:00 前到，处理 20 分钟')
  }
  evaluate()
}
async function evaluate() {
  if (busy.value) return
  const order = parseOrder(input.value)
  if (!order.id) {problems.value=order;return}
  problems.value = null
  busy.value = true
  try {
    let matrix = sample
    if (online.value) {
      const response = await fetch('./api/route?id=' + order.id, {
        method: 'POST', headers: { 'X-Xuntu':'route' }, signal:AbortSignal.timeout(70000)
      })
      if (!response.ok) throw Error()
      matrix = await response.json()
    }
    comparison.value = compareOrder(order, matrix)
    choosePlan(comparison.value.best.index)
  } catch {
    problems.value={error:'车程数据暂不可用，请检查千舆配置，或切回实测样例。'}
  } finally {
    busy.value=false
  }
}
if (new URLSearchParams(location.search).get('case') === 'quarry') {
  setText(examples[1][1])
  evaluate()
}

function selectStation(id) {
  selected.value = id===selected.value ? null : id
  nextTick(()=>{
    const area = timeline.value
    const row = area?.querySelector('.chosen')
    if (row && !compact.value) area.scrollTop = row.offsetTop - area.clientHeight/2 + row.clientHeight/2
  })
}
function switchRoute(next) {
  proposed.value = next
  selected.value = null
}
function choosePlan(index){
  pick.value=index
  switchRoute(true)
  selectStation(candidate.value.urgent.id)
  modal.value?.close()
}
function edit(reset=false){
  comparison.value=null
  selected.value=null
  problems.value=null
  applied.value=false
  proposed.value=false
  if (reset) {setText(examples[0][1]);online.value=false}
  if (timeline.value) timeline.value.scrollTop=0
  if (!reset) nextTick(displayInput)
}
function show(name){dialog.value=name;modal.value.showModal()}
function download() {
  const list = [['站次','站点','工单','预计到达','到达时限','服务分钟','预计离开','车程分钟','公里','晚到分钟'],
    [0,nameOf('depot'),'出发',clock(start),'',0,clock(start),0,0,0],
    ...plan.value.stops.map((s,i)=>[i+1,nameOf(s.id),s.task,clock(s.arrival),clock(s.due),s.service,clock(s.end),s.minutes,s.km,s.late])]
  const url=URL.createObjectURL(new Blob(['\uFEFF'+list.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download='巡途-'+heading.value+'.csv'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
</script>

<template>
  <header>
    <div class="identity"><span class="logo"><Route :size="23" :stroke-width="2.6"/></span>巡途</div>
    <h1>巡检插单助手</h1><span class="city-name"><MapPin :size="14"/>马鞍山软件园</span>
    <div class="navright">
      <button class="source" title="数据说明" @click="show('source')"><span class="dot"></span>{{online?'千舆在线算路':'千舆实测样例'}}<CircleHelp :size="15"/></button>
      <button title="重置班次" aria-label="重置班次" :disabled="busy" @click="edit(true)"><RotateCcw/><span>重置</span></button>
      <a href="https://github.com/YouRen1320/xuntu" target="_blank" rel="noopener" title="GitHub 源码" aria-label="GitHub 源码"><GitBranch/><span>GitHub</span></a>
    </div>
  </header>
  <main>
    <aside>
      <div class="schedule">
        <div class="flex between">
          <h2>{{heading}}</h2>
          <button class="export" title="导出当前路线 CSV" @click="download"><Download :size="16"/>导出</button>
        </div>
        <p class="shift"><MapPin/>马鞍山 <i></i><CarFront/> 驾车 <i></i> {{clock(start)}} 出发</p>
        <div class="numbers">
          <div><label>巡检点</label><b>{{plan.stops.length}}</b> 站</div>
          <div><label>总里程</label><b>{{plan.distance.toFixed(1)}}</b> km</div>
          <div><label>预计结束</label><b>{{clock(plan.end)}}</b></div>
        </div>
      </div>
      <div class="section-header"><strong>站点安排</strong><span :class="plan.late.length?'red':'green'">
        <TriangleAlert v-if="plan.late.length"/><CheckCheck v-else/>{{plan.late.length?plan.late.length+' 站超时':'全部准时'}}</span></div>
      <div class="timeline" ref="timeline">
        <button class="row first" :class="{chosen:selected==='depot'}" @click="selectStation('depot')">
          <time>{{clock(start)}}</time><i><Navigation2 :size="14" fill="currentColor"/></i>
          <div class="station"><b>{{nameOf('depot')}}</b></div><span class="start">出发</span>
        </button>
        <button class="row" v-for="(s,i) in plan.stops" :key="s.id" :class="{chosen:s.id===selected,urgent:s.urgent,late:s.late}" @click="selectStation(s.id)">
          <time>{{clock(s.arrival)}}</time><i><Zap v-if="s.urgent" :size="14" fill="currentColor"/><template v-else>{{i+1}}</template></i>
          <div class="station">
            <b>{{nameOf(s.id)}}</b>
            <small>{{s.task}} · {{s.service}} 分钟</small>
            <small v-if="s.id===selected" class="detail">车程 {{s.minutes}} 分钟 · {{clock(s.end)}} 离开</small>
          </div>
          <div class="limit">
            <strong v-if="s.late" class="red">晚 {{s.late}} 分钟</strong>
            <strong v-else-if="s.urgent" class="orange">急单</strong>
            <strong v-else-if="proposed && rowDelta(s)" class="blue">{{signed(rowDelta(s))}} 分钟</strong>
            <small>{{clock(s.due)}} 前到</small>
          </div>
        </button>
      </div>
      <div class="total"><Clock3/>行车 {{plan.driving}} 分钟<i></i>作业 {{plan.end-start-plan.driving}} 分钟</div>
    </aside>
    <div class="workspace">
      <RouteMap :plan="plan" :original="original" :compare="!!comparison" :applied="applied" :focus-id="candidate?.urgent.id"
        :selected="selected" :compact="compact" @select="selectStation" @switch="switchRoute"/>
      <section class="composer">
        <form v-if="!comparison" @submit.prevent="evaluate">
          <div class="compose-top">
            <h3><Zap fill="currentColor"/>临时插单</h3>
            <div class="examples"><button v-for="[title,txt] in examples" type="button" :disabled="busy" :key="title" :aria-pressed="input===txt" @click="setText(txt)">{{title}}</button></div>
          </div>
          <div class="feedback" v-if="problems" role="alert">
            <span>{{problems.error||'请选择具体地点'}}</span>
            <button v-for="id in problems.choices" :key="id" type="button" @click="chooseSite(id)">{{nameOf(id)}}</button>
          </div>
          <div class="field">
            <input ref="textBox" aria-label="临时工单" :disabled="busy" v-model="input" maxlength="120" @input="problems=null" placeholder="地点、几点前到、处理几分钟">
            <button class="primary" type="submit" :disabled="busy"><LoaderCircle v-if="busy" class="spin"/><Waypoints v-else/>{{busy?'算路中':'测算插单'}}</button>
          </div>
          <div class="compose-foot"><button type="button" :disabled="busy" @click="show('sites')"><MapPinned/>可选地点<ChevronRight/></button>
            <label v-if="hasKey" class="live"><input type="checkbox" v-model="online" :disabled="busy">千舆在线算路 · 最多 16 积分</label>
            <span v-else>比较 6 个插入位置</span>
          </div>
        </form>
        <div v-else class="decision" aria-live="polite">
          <div class="flex between">
            <h3 :class="candidate.late.length?'red':'green'">
              <TriangleAlert v-if="candidate.late.length"/><CheckCheck v-else/>{{status}}
            </h3>
            <button v-if="!applied" class="export" @click="show('compare')"><ListOrdered/>6 个方案</button>
          </div>
          <p>{{summary}}</p>
          <div class="actions">
            <span>里程 <b>{{signed(candidate.distance-original.distance)}} km</b></span>
            <span>结束 <b>{{signed(candidate.end-original.end)}} 分钟</b></span>
            <button v-if="!applied" class="modify" @click="edit()"><PencilLine/>修改</button>
            <button class="primary" v-if="applied" @click="edit()"><Undo2/>撤销插单</button>
            <button class="primary" v-else-if="!candidate.late.length" @click="applied=true;switchRoute(true)"><Check/>采纳方案</button>
            <button v-else class="primary" @click="edit(true)"><Undo2/>保留原路线</button>
          </div>
        </div>
      </section>
    </div>
  </main>
  <dialog ref="modal" aria-labelledby="dialog-title" @click.self="modal.close()">
    <article>
      <button class="close" aria-label="关闭" @click="modal.close()"><X/></button>
      <template v-if="dialog==='compare' && comparison">
        <h2 id="dialog-title">插入位置对比</h2>
        <p>{{nameOf(candidate.urgent.id)}} · {{clock(candidate.urgent.due)}} 前到 · 作业 {{candidate.urgent.service}} 分钟</p>
        <div class="option labels"><span>出发站点</span><span>急单到达</span><span>结束</span><span>超时</span></div>
        <button class="option" v-for="(v,i) in comparison.variants" :key="i" :aria-pressed="pick===i" @click="choosePlan(i)">
          <span>{{nameOf(v.stops[i-1]?.id||'depot')}} <b v-if="comparison.best.index===i">优选</b></span>
          <span :class="{red:v.urgent.late}">{{clock(v.urgent.arrival)}}</span><span>{{clock(v.end)}}</span>
          <span :class="v.late.length?'red':'green'">{{v.late.length?v.late.length+' 站':'无'}}</span>
        </button>
      </template>
      <template v-else-if="dialog==='sites'">
        <h2 id="dialog-title">可选急单地点</h2>
        <button class="site" v-for="id in extra" :key="id" @click="setText(nameOf(id)+'，16:00 前到，处理 20 分钟');modal.close();displayInput()"><MapPin/>{{nameOf(id)}}<ArrowRight/></button>
      </template>
      <template v-else>
        <h2 id="dialog-title">行程数据</h2>
        <p>马鞍山软件园示例班次，工单和时限为虚构。车程和里程来自高德千舆驾车路线规划，样例采集于 2026 年 12 月 15 日。车程向上取整至分钟，单段路程保留一位小数。</p>
        <p>原有五站顺序固定。优先满足急单到达时限，再比较超时站数、累计迟到时间、结束时间和里程。超时按到达时间计算。</p>
        <p>路线沿公开路网作示意，建筑为简化模型，不用于导航。工单在本地按规则解析，公开版不查询实时路况，不消耗访问者的积分。</p>
      </template>
    </article>
  </dialog>
</template>
