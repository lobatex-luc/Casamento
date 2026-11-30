// Netlify runs this as the site's only function. netlify.toml redirects /api/*
// here, and the Hono app in src/server/app.ts does the routing.
import app from '../../src/server/app'

const FUNCTION_PATH = '/.netlify/functions/api'

export default async function handler(req: Request, context?: { deploy?: { context?: string } }): Promise<Response> {
  const url = new URL(req.url)
  // Netlify calls the function at /.netlify/functions/api/..., so put /api back.
  if (url.pathname.startsWith(FUNCTION_PATH)) url.pathname = `/api${url.pathname.slice(FUNCTION_PATH.length)}`
  const body = req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer()
  const request = new Request(url, { method: req.method, headers: req.headers, body })
  const isPreview = context?.deploy?.context === 'deploy-preview'
  const isProduction = context?.deploy?.context === 'production'
  return app.fetch(request, {
    STRIPE_SECRET_KEY: isPreview ? undefined : process.env.STRIPE_SECRET_KEY,
    MERCADO_PAGO_ACCESS_TOKEN: isPreview ? process.env.MERCADO_PAGO_ACCESS_TOKEN
      : isProduction ? process.env.MERCADO_PAGO_PRODUCTION_TOKEN : undefined,
    MERCADO_PAGO_MODE: isPreview ? 'teste' : isProduction ? 'producao' : undefined,
    MERCADO_PAGO_WEBHOOK_SECRET: isProduction ? process.env.MERCADO_PAGO_WEBHOOK_SECRET : undefined,
    RSVP_ADMIN_TOKEN: process.env.RSVP_ADMIN_TOKEN,
    PUBLIC_INVITE_URL: isProduction ? 'https://lobatex-luc.github.io/Casamento/' : undefined,
    SITE_ORIGIN: isPreview ? url.origin : process.env.SITE_ORIGIN ?? process.env.URL,
  })
}
