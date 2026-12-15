import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createRouter } from './server/matrix.js'
import { extra } from './src/stations.js'

export default defineConfig(({ mode, command }) => {
  const key = command === 'serve' ? loadEnv(mode, process.cwd(), 'QIANYU_').QIANYU_API_KEY : ''
  return {
    base: './',
    optimizeDeps: {
      include: ['three', 'three/addons/controls/OrbitControls.js', 'three/addons/geometries/RoundedBoxGeometry.js',
        'three/addons/lines/Line2.js', 'three/addons/lines/LineGeometry.js', 'three/addons/lines/LineMaterial.js']
    },
    define: { __HAS_ROUTER__: JSON.stringify(Boolean(key)) },
    plugins: [
      vue(),
      {
        name: 'local-qianyu',
        apply: 'serve',
        configureServer(server) {
          if (!key) return
          const route = createRouter(key)
          server.middlewares.use('/api/route', async (req, res) => {
            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-store')
            const id = new URL(req.url, 'http://localhost').searchParams.get('id')
            if (req.method !== 'POST' || !extra.includes(id) ||
              req.headers.origin !== 'http://127.0.0.1:' + req.socket.localPort ||
              req.headers['x-xuntu'] !== 'route') {
              res.writeHead(403).end('{}')
              return
            }
            try {
              res.end(JSON.stringify(await route(id)))
            } catch {
              res.writeHead(502).end('{}')
            }
          })
        }
      }
    ]
  }
})
