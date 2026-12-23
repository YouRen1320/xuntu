// Reproduce the one-minute cutoff without a bundler, API key or network.
import { clock, compareOrder } from '../src/plan.js'
import { sample } from '../src/sample.js'
import { baseJobs, nameOf } from '../src/stations.js'

const order = { id: 'quarry', due: 14 * 60 + 42, service: 25, urgent: true }
const original = compareOrder(order, sample)
const tighter = compareOrder({ ...order, due: order.due - 1 }, sample)

function describe(scenario, plan) {
  const from = plan.index === 0 ? 'depot' : baseJobs[plan.index - 1].id
  return {
    '场景': scenario,
    '上一站': nameOf(from),
    '急单时限': clock(plan.urgent.due),
    '预计到达': clock(plan.urgent.arrival),
    '急单迟到（分）': plan.urgent.late,
    '迟到站数': plan.late.length,
    '累计迟到（分）': plan.totalLate,
  }
}

console.log('采石矶抢修，作业 25 分钟。采用仓库的固定路段样本。')
console.table([
  describe('原时限', original.best),
  describe('提前一分钟', tighter.best),
  describe('提前后保留原路线', tighter.variants[original.best.index]),
])
