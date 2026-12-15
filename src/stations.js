// Public landmarks. Work orders and deadlines are fictional. Coordinates are GCJ-02.
export const places = {
  depot: ['马鞍山软件园', '118.556289,31.696776', '软件园'],
  arena: ['奥体中心', '118.557280,31.680391', '奥体'],
  campus: ['安工大秀山校区', '118.554129,31.675321', '秀山'],
  mall: ['万达广场', '118.505593,31.659659', '万达'],
  lake: ['雨山湖公园', '118.504378,31.691221', '雨山湖'],
  east: ['马鞍山东站', '118.540892,31.692520', '东站'],
  library: ['市图书馆', '118.506773,31.664857', '太白大道图书馆'],
  district: ['雨山区图书馆', '118.496986,31.689488', '育才路图书馆'],
  railway: ['马鞍山站', '118.502361,31.707324', '老火车站'],
  quarry: ['采石矶景区', '118.457456,31.655648', '采石矶'],
  expo: ['市会展中心', '118.552945,31.679388', '会展中心']
}

export const baseJobs = [
  { id: 'arena', task: '配电巡检', due: 850, service: 15 },
  { id: 'campus', task: '消防检查', due: 880, service: 15 },
  { id: 'mall', task: '电梯巡检', due: 925, service: 20 },
  { id: 'lake', task: '机房巡检', due: 965, service: 20 },
  { id: 'east', task: '设备复检', due: 1010, service: 15 }
]
export const start = 13 * 60 + 30
export const nameOf = id => places[id][0]
export const extra = Object.keys(places).filter(id => id !== 'depot' && !baseJobs.some(j => j.id === id))

export function legs(id) {
  const stops = ['depot', ...baseJobs.map(j => j.id)]
  const sequence = stops.slice(1).map((to, index) => [stops[index], to])
  return [...sequence, ...stops.map(from => [from, id]), ...stops.slice(1).map(to => [id, to])]
}
