import { nameOf, extra, places, start, baseJobs } from './stations.js'

export function clock(time) {
  return [Math.floor(time / 60), time % 60].map(n => String(n).padStart(2, '0')).join(':')
}

function chineseNumber(s) {
  const digit = c => '零一二三四五六七八九'.indexOf(c)
  if (!s.includes('十')) return [...s].map(digit).join('')
  const [tens, units] = s.split('十')
  return (tens ? digit(tens) : 1) * 10 + (units ? digit(units) : 0)
}

export function parseOrder(raw) {
  const value = raw.normalize('NFKC').trim()
    .replace(/两(?=点|时|分钟)/g, '二')
    .replace(/[零一二三四五六七八九十]+(?=点|时|分)/g, chineseNumber)
  if (!value) return { error: '请填写地点、到达时限和作业时长' }
  let ids = extra.filter(id => [nameOf(id), ...places[id][2].split('|')].some(alias => value.includes(alias)))
  if (!ids.length && value.includes('图书馆')) ids = ['library', 'district']
  if (ids.length > 1) return { choices: ids }
  if (!ids.length) return { error: '还没有这个站点的路程数据，请从下方选择急单地点。', choices: extra }
  const time = value.match(/(?<!\d)(上午|中午|下午|晚上)?\s*(\d{1,2})(?::(\d{2})(?!\d)|[点时](半|\d{1,2}(?=分(?!钟)))?)/)
  const duration = value.match(/(?<![.\d-])(\d+)\s*(?:分钟|min)/i)
  if (!time) return { error: '请注明几点前到达，例如 15:00 前到。' }
  let hour = Number(time[2])
  const minute = Number(time[3] || (time[4] === '半' ? 30 : time[4]) || 0)
  if (['中午','下午','晚上'].includes(time[1]) && hour < 12) hour += 12
  if (hour > 23 || minute > 59) return { error: '到达时限无效，请使用 24 小时制。' }
  if (!duration || +duration[1] < 1 || +duration[1] > 180) return { error: '请注明作业时长，范围为 1 至 180 分钟。' }
  return { id: ids[0], due: hour * 60 + minute, service: Number(duration[1]), task: '临时抢修', urgent: true }
}

export function itinerary(jobs, matrix) {
  let from = 'depot'
  let end = start
  let distance = 0
  let driving = 0
  const stops = jobs.map(job => {
    const leg = matrix[from + ':' + job.id]
    if (!leg || !leg.every(n => Number.isFinite(n) && n >= 0) || leg.length !== 2) {
      throw new Error('缺少有效路段数据')
    }
    const [minutes, km] = leg
    const arrival = end + minutes
    end = arrival + job.service
    driving += minutes
    distance += km
    from = job.id
    return { ...job, arrival, end, minutes, km, late: Math.max(0, arrival - job.due) }
  })
  const late = stops.filter(s => s.late)
  return { stops, end, distance: +distance.toFixed(1), driving, late }
}

export function compareOrder(order, matrix) {
  const original = itinerary(baseJobs, matrix)
  const variants = Array.from({ length: baseJobs.length + 1 }, (_, index) => {
    const jobs = baseJobs.toSpliced(index, 0, order)
    const plan = itinerary(jobs, matrix)
    const urgent = plan.stops[index]
    const totalLate = plan.late.reduce((sum, s) => sum + s.late, 0)
    // A missed emergency is always worse than moving an ordinary appointment.
    return { ...plan, index, urgent, totalLate }
  })
  const sorted = [...variants].sort((a, b) =>
    a.urgent.late - b.urgent.late ||
    a.late.length - b.late.length ||
    a.totalLate - b.totalLate ||
    a.end - b.end || a.distance - b.distance || a.urgent.arrival - b.urgent.arrival)
  return { original, variants, best: sorted[0] }
}
