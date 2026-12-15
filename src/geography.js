import { places } from './stations.js'
import roads from './roads.json'

export const mapSize = [6554, 5237]
export const mapUrl = import.meta.env.BASE_URL + 'maanshan.webp'
const merc = a => Math.asinh(Math.tan(a * Math.PI / 180)) * 180 / Math.PI
const units = 1280 * 8192 / 360

// Local sheet alignment for the schematic view, never used to calculate travel time.
export function point(id) {
  const [x,y] = places[id][1].split(',').map(Number)
  return [(x - .00538 - 118.396) * units, (merc(31.758) - merc(y + .00207)) * units]
}

export function track(a, b) {
  const line = roads[a+':'+b] || [...roads[b+':'+a]].reverse()
  return [point(a), ...line, point(b)]
}
