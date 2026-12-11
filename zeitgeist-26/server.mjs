// Production server for the built site (dist/), used by `npm start` on Railway.
//  - Pages (index.html) are sent with "Cache-Control: no-cache", so browsers check
//    for a new version on every visit: a redeploy, or switching VITE_SITE_MODE to
//    live, shows up at once instead of an old copy kept for hours.
//  - Files in /assets/ have a content hash in their name, so they are cached for a year.
//  - Any other path that is not a file gets index.html (the app's router handles it).
//  - Text files are gzipped.
//  - VITE_SITE_MODE (production | live) is read when the server starts and written
//    into index.html as window.__SITE_MODE__, so changing that Railway variable takes
//    effect on the restart Railway does, without a rebuild (see src/launch/siteMode.js).
import { createServer } from 'node:http'
import { readFileSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const ROOT = fileURLToPath(new URL('./dist/', import.meta.url))
const PORT = Number(process.env.PORT) || 3000
// unset or unknown: no override, the page uses the mode it was built with (.env)
const SITE_MODE = ['production', 'live'].includes(process.env.VITE_SITE_MODE) ? process.env.VITE_SITE_MODE : null
const INDEX = join(ROOT, 'index.html')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
}
const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.webmanifest', '.svg', '.txt', '.xml', '.ttf'])

// files are read once and kept in memory (the built site is small)
const cache = new Map()
function load(full) {
  let entry = cache.get(full)
  if (!entry) {
    const st = statSync(full)
    if (!st.isFile()) return null
    let body = readFileSync(full)
    const ext = extname(full).toLowerCase()
    if (full === INDEX && SITE_MODE) {
      const script = `<script>window.__SITE_MODE__=${JSON.stringify(SITE_MODE)}</script>`
      body = Buffer.from(body.toString('utf8').replace('<head>', `<head>${script}`))
    }
    entry = {
      ext,
      body,
      gzip: COMPRESSIBLE.has(ext) && body.length > 1024 ? gzipSync(body) : null,
      etag: `"${body.length.toString(36)}-${Math.round(st.mtimeMs).toString(36)}-${SITE_MODE || 'built'}"`,
    }
    cache.set(full, entry)
  }
  return entry
}

function find(pathname) {
  let decoded
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null
  }
  const full = normalize(join(ROOT, decoded))
  if (!full.startsWith(ROOT)) return null // no ../ outside dist
  try {
    return load(full)
  } catch {
    return null
  }
}

createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    res.end()
    return
  }
  const { pathname } = new URL(req.url, 'http://localhost')
  const isAsset = pathname.startsWith('/assets/')
  let file = find(pathname)
  if (!file) {
    // a missing asset or file is a real 404; any other path is a page of the app
    if (isAsset || extname(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' })
      res.end('Not found')
      return
    }
    file = find('/index.html')
  }

  const headers = {
    'Content-Type': TYPES[file.ext] || 'application/octet-stream',
    'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
    ETag: file.etag,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    Vary: 'Accept-Encoding',
  }
  if (req.headers['if-none-match'] === file.etag) {
    res.writeHead(304, headers)
    res.end()
    return
  }
  let body = file.body
  if (file.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    body = file.gzip
    headers['Content-Encoding'] = 'gzip'
  }
  headers['Content-Length'] = body.length
  res.writeHead(200, headers)
  res.end(req.method === 'HEAD' ? undefined : body)
}).listen(PORT, '0.0.0.0', () => console.log(`Serving dist/ on port ${PORT} (site mode: ${SITE_MODE || 'as built'})`))
