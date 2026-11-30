import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'


/**
 * Serves the `/api` routes during `vite dev` with the same Hono app the Netlify
 * Function runs in production, so there is no second server to start locally.
 * (Editar src/server/app.ts exige reiniciar o dev server.)
 */
function apiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'ever-and-aye-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.originalUrl ?? req.url ?? '/'
        if (!url.startsWith('/api/')) return next()
        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) if (typeof value === 'string') headers.set(key, value)
          const method = req.method ?? 'GET'
          const request = new Request(new URL(url, 'http://localhost'), {
            method,
            headers,
            body: method === 'GET' || method === 'HEAD' || !chunks.length ? undefined : Buffer.concat(chunks),
          })
          const { default: app } = await import('./src/server/app')
          const response = await app.fetch(request, {
            STRIPE_SECRET_KEY: env.STRIPE_SECRET_KEY,
            MERCADO_PAGO_ACCESS_TOKEN: env.MERCADO_PAGO_ACCESS_TOKEN,
            MERCADO_PAGO_MODE: 'teste',
            SITE_ORIGIN: env.SITE_ORIGIN,
          })
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (error) {
          server.config.logger.error(`[api] ${String(error)}`)
          res.statusCode = 500
          res.setHeader('content-type', 'application/json')
          res.end(JSON.stringify({ error: 'The API failed to answer.' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: mode === 'pages' ? '/Casamento/' : '/',
    plugins: [react(), tailwindcss(), apiPlugin(env)],
    server: { port: 5347, strictPort: false },
  }
})
