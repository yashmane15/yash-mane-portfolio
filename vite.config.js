import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const apiModules = {
  '/api/tora': new URL('./api/tora.js', import.meta.url).href,
  '/api/portfolio-content': new URL('./api/portfolio-content.js', import.meta.url).href,
  '/api/admin/login': new URL('./api/admin/login.js', import.meta.url).href,
  '/api/admin/logout': new URL('./api/admin/logout.js', import.meta.url).href,
  '/api/admin/session': new URL('./api/admin/session.js', import.meta.url).href,
  '/api/admin/content': new URL('./api/admin/content.js', import.meta.url).href,
  '/api/admin/publish': new URL('./api/admin/publish.js', import.meta.url).href,
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let raw = ''
    request.on('data', (chunk) => { raw += chunk })
    request.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}) } catch (error) { reject(error) }
    })
    request.on('error', reject)
  })
}

const localServerlessApi = (env) => ({
  name: 'local-serverless-api',
  configureServer(server) {
    server.middlewares.use(async (request, response, next) => {
      const pathname = new URL(request.url, 'http://localhost').pathname
      const moduleUrl = apiModules[pathname]
      if (!moduleUrl) return next()
      Object.assign(process.env, env)
      response.status = (code) => { response.statusCode = code; return response }
      response.json = (payload) => {
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        response.end(JSON.stringify(payload))
        return response
      }
      try {
        request.body = ['POST', 'PUT', 'PATCH'].includes(request.method) ? await readJson(request) : {}
        const { default: handler } = await import(/* @vite-ignore */ moduleUrl)
        await handler(request, response)
      } catch (error) {
        console.error('Local API request failed:', {
          code: error?.code,
          name: error?.name,
          message: error?.message,
          url: error?.url,
          stack: error?.stack,
        })
        if (!response.headersSent) response.status(500).json({ error: 'The local API request failed.' })
      }
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
  plugins: [react(), localServerlessApi(env)],
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
  server: {
    port: 3000,
  },
  }
})
