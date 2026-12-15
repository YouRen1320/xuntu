import { direction } from './qianyu.js'
import { places, legs, extra } from '../src/stations.js'

export function createRouter(key, getLeg = direction) {
  const cache = new Map()
  async function read(from, to) {
    const pair = from + ':' + to
    const saved = cache.get(pair)
    if (saved && saved.expires > Date.now()) return saved.result
    const result = getLeg(key, places[from][1], places[to][1])
      .then(({minutes, meters}) => [minutes, Math.round(meters / 100) / 10])
      .catch(error => {
        cache.delete(pair)
        throw error
      })
    cache.set(pair, { result, expires: Date.now() + 15 * 60000 })
    return result
  }
  return async id => {
    if (!extra.includes(id)) throw new Error('未收录的站点')
    const matrix = {}
    for (const [from, to] of legs(id)) {
      matrix[from + ':' + to] = await read(from, to)
    }
    return matrix
  }
}
