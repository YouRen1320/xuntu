import test from 'node:test'
import assert from 'node:assert/strict'
import { compareOrder, parseOrder, itinerary, clock } from '../src/plan.js'
import { sample } from '../src/sample.js'
import { baseJobs, legs, extra } from '../src/stations.js'
import { createRouter } from '../server/matrix.js'
import { direction } from '../server/qianyu.js'

test('能确认图书馆分馆，保留中文时限，拒绝不完整工单',()=>{
  assert.deepEqual(parseOrder('图书馆，下午两点前到，处理二十分钟').choices,['library','district'])
  assert.equal(parseOrder('市图书馆 14:40 20分钟').service,20)
  assert.equal(parseOrder('雨山区图书馆，下午三点半前到，二十分钟').due,930)
  for(const str of ['','采石矶','马鞍山站 26:80 10分钟','市图书馆 12:00 0分钟'])assert.ok(parseOrder(str).error)
})
test('各位置保留原次序，逐段计时，六种方案覆盖所有急单',()=>{
  const base = itinerary(baseJobs,sample)
  assert.equal(clock(base.end),'16:08')
  for(const id of extra){
    assert(legs(id).every(([a,b])=>sample[a+':'+b]))
    const {variants}=compareOrder({id,due:950,service:20,urgent:true},sample)
    assert.equal(variants.length,6)
    for (const plan of variants) {
      assert.deepEqual(plan.stops.filter(s=>!s.urgent).map(s=>s.id),baseJobs.map(j=>j.id))
      assert.equal(plan.end,810+plan.driving+105)
    }
  }
})
test('准时插入、下游超时和急单本身超时三种结果可复现',()=>{
  const run = q => compareOrder(parseOrder(q),sample).best
  const feasible = run('市图书馆，15:30 前到，20分钟')
  assert.equal(clock(feasible.urgent.arrival),'15:01')
  assert.equal(feasible.late.length,0)
  assert.deepEqual(run('采石矶，14:45，25分钟').late.map(s=>[s.id,s.late]),[['mall',2],['lake',1]])
  assert.equal(run('采石矶，14:00，20分钟').urgent.late,6)
})
test('多订单共用原路线，不接受列表外的通行请求',async()=>{
  let count=0
  const get=createRouter('local-fixture',async()=>{count++;return{minutes:3,meters:1250}})
  await Promise.all([get('library'),get('library')])
  assert.equal(count,16)
  await get('expo')
  assert.equal(count,27)
  await assert.rejects(get('outside'))
  assert.equal(count,27)
})
test('千舆服务拒绝残缺响应，不把错误当作零车程',async()=>{
  const fake=async()=>({ok:true,json:async()=>({code:0,data:{}})})
  await assert.rejects(direction('fixture','a','b',fake),/车程/)
})

test('急单时限提前一分钟，推荐改道；保留原路线只迟到一分钟', () => {
  const order = parseOrder('采石矶，14:42 前到，25分钟')
  const exact = compareOrder(order, sample).best
  assert.equal(exact.urgent.arrival, order.due)
  assert.equal(exact.urgent.late, 0)
  assert.ok(!exact.late.includes(exact.urgent))
  assert.equal(exact.totalLate, 3)

  const { best, variants } = compareOrder({ ...order, due: order.due - 1 }, sample)
  const unchanged = variants[exact.index]
  assert.equal(unchanged.urgent.late, 1)
  assert.equal(unchanged.totalLate, 4)
  assert.equal(unchanged.end, exact.end)

  // 当前规则优先保证急单准时，即使这会增加其他站点的迟到时间。
  assert.equal(clock(best.urgent.arrival), '14:25')
  assert.equal(best.urgent.late, 0)
  assert.equal(best.totalLate, 124)
})

test('路段查询失败后重试，只重新请求失败和未查询的路段', async () => {
  const calls = []
  const get = createRouter('fixture', async (_key, from, to) => {
    calls.push([from, to])
    if (calls.length === 2) throw new Error('路段查询超时')
    return { minutes: 3, meters: 1250 }
  })
  await assert.rejects(get('library'), /路段查询超时/)
  const matrix = await get('library')
  const expected = legs('library').map(([from, to]) => from + ':' + to)
  assert.deepEqual(Object.keys(matrix).sort(), expected.sort())
  assert.equal(calls.length, expected.length + 1)
  assert.deepEqual(calls[1], calls[2])
})
