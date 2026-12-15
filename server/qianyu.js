const base = 'https://aicloud.amap.com/rest/api/qianyu/lbs/'

export async function direction(key, origin, destination, send = fetch) {
  if (!key) throw new Error('未设置千舆密钥')
  const response = await send(base + 'direction', {
    method: 'POST',
    headers: { key, 'content-type': 'application/json' },
    body: JSON.stringify({ request: { mode: 'driving', origin, destination } }),
    signal: AbortSignal.timeout(12000),
    redirect: 'error'
  })
  if (!response.ok) throw new Error('千舆 HTTP ' + response.status)
  const payload = await response.json()
  if (String(payload.code) !== '0') throw new Error('千舆业务错误 ' + Number(payload.code))
  const path = payload.data?.route?.paths?.[0]
  const seconds = Number(path?.duration ?? path?.cost?.duration)
  const meters = Number(path?.distance)
  if (![seconds, meters].every(n => Number.isFinite(n) && n > 0)) {
    throw new Error('该路段没有可用车程')
  }
  return { minutes: Math.ceil(seconds / 60), meters }
}
