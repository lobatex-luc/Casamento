// Netlify runs this as the site's only function. netlify.toml redirects /api/*
// here, and the Hono app in src/server/app.ts does the routing.
import app from '../../src/server/app'

const FUNCTION_PATH = '/.netlify/functions/api'

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url)
  // Netlify calls the function at /.netlify/functions/api/..., so put /api back.
  if (url.pathname.startsWith(FUNCTION_PATH)) url.pathname = `/api${url.pathname.slice(FUNCTION_PATH.length)}`
  const body = req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer()
  const request = new Request(url, { method: req.method, headers: req.headers, body })
  return app.fetch(request, {
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    SITE_ORIGIN: process.env.SITE_ORIGIN ?? process.env.URL,
  })
}
