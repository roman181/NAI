import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { performance } from 'node:perf_hooks'

const started = performance.now()
const root = resolve(process.cwd(), 'dist')
const port = Number(process.env.PORT || 3000)
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' }

const server = createServer((request, response) => {
  let pathname
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname) }
  catch { response.writeHead(400).end('Bad request'); return }
  const requested = pathname === '/' ? '/index.html' : pathname
  const file = resolve(root, `.${requested}`)
  if (file !== root && !file.startsWith(`${root}${sep}`)) { response.writeHead(403).end('Forbidden'); return }
  try {
    if (!statSync(file).isFile()) throw new Error('Not a file')
    response.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
    if (request.method === 'HEAD') response.end()
    else createReadStream(file).pipe(response)
  } catch { response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found') }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`Static app ready at http://0.0.0.0:${port} (${root}); startup ${((performance.now() - started) / 1000).toFixed(3)}s`)
})
