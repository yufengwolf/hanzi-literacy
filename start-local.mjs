import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'dist', 'build', 'h5')
const PORT = Number(process.env.PORT) || 6610
const HOST = '0.0.0.0'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
}

if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  console.error('未找到构建产物，请先运行: npm run build:h5')
  process.exit(1)
}

const lanIPs = () => Object.values(os.networkInterfaces())
  .flat()
  .filter(n => n && n.family === 'IPv4' && !n.internal)
  .map(n => n.address)

const server = http.createServer((req, res) => {
  let urlPath
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
    return res.end('400 Bad Request')
  }

  if (urlPath === '/' || urlPath.endsWith('/')) urlPath += 'index.html'
  const filePath = path.resolve(ROOT, '.' + urlPath)
  if (!filePath.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
    return res.end('403 Forbidden')
  }

  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('404 Not Found')
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    })
    fs.createReadStream(filePath).pipe(res)
  })
})

server.listen(PORT, HOST, () => {
  console.log('\n汉字认字量检测 H5 · 本地局域网服务')
  console.log(`  本地:   http://127.0.0.1:${PORT}`)
  for (const ip of lanIPs()) {
    console.log(`  局域网: http://${ip}:${PORT}   ← 手机连同一 WiFi 打开`)
  }
  console.log(`  目录:   ${ROOT}`)
  console.log('  停止:   Ctrl+C\n')
})
