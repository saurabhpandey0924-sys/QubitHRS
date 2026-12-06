const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT_DIR, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');
const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 8;

const rateBucket = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8'
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBucket.get(ip) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_WINDOW_MS;
  }
  entry.count += 1;
  rateBucket.set(ip, entry);
  return entry.count > RATE_MAX_REQUESTS;
}

function handleContactPost(req, res) {
  const ip = req.socket.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    sendJson(res, 429, { ok: false, error: 'Too many requests. Please wait a minute and try again.' });
    return;
  }

  let body = '';
  let aborted = false;

  req.on('data', (chunk) => {
    if (aborted) return;
    body += chunk;
    if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
      aborted = true;
      sendJson(res, 413, { ok: false, error: 'Payload too large.' });
      req.destroy();
    }
  });

  req.on('end', () => {
    if (aborted) return;

    let data;
    try {
      data = JSON.parse(body || '{}');
    } catch {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
      return;
    }

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const phone = String(data.phone || '').trim().slice(0, 40);
    const timeline = String(data.timeline || '').trim().slice(0, 80);
    const service = String(data.service || '').trim().slice(0, 100);
    const message = String(data.message || '').trim();

    if (!name || name.length > 120) {
      sendJson(res, 400, { ok: false, error: 'Please provide a valid name (1–120 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || message.length > 4000) {
      sendJson(res, 400, { ok: false, error: 'Please provide project details (1–4000 characters).' });
      return;
    }

    const record = {
      id: 'inq_' + crypto.randomBytes(6).toString('hex'),
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      timeline,
      service,
      message
    };

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.appendFileSync(INQUIRIES_FILE, JSON.stringify(record) + '\n', 'utf8');
      sendJson(res, 201, { ok: true, id: record.id });
    } catch (err) {
      console.error('Failed to persist inquiry:', err);
      sendJson(res, 500, { ok: false, error: 'Unable to save inquiry. Please email qubithrs@gmail.com directly.' });
    }
  });
}

function createServer(port) {
  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    let reqUrl;
    try {
      reqUrl = new URL(req.url, `http://localhost:${port}`);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 Bad Request');
      return;
    }

    if (reqUrl.pathname === '/api/health' && req.method === 'GET') {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (reqUrl.pathname === '/api/contact' && req.method === 'POST') {
      handleContactPost(req, res);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('405 Method Not Allowed');
      return;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(reqUrl.pathname);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('400 Bad Request');
      return;
    }

    if (decodedPath === '/' || decodedPath === '') {
      decodedPath = '/index.html';
    }

    const safeRel = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, '');
    const resolvedFile = path.resolve(ROOT_DIR, '.' + path.sep + safeRel);

    // Block traversal outside root and block private data/ directory
    if (
      (resolvedFile !== ROOT_DIR && !resolvedFile.startsWith(ROOT_DIR + path.sep)) ||
      resolvedFile === DATA_DIR ||
      resolvedFile.startsWith(DATA_DIR + path.sep)
    ) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    fs.stat(resolvedFile, (err, stats) => {
      if (err || !stats.isFile()) {
        const htmlFilePath = resolvedFile + '.html';
        if (fs.existsSync(htmlFilePath) && fs.statSync(htmlFilePath).isFile()) {
          serveFile(htmlFilePath, res);
          return;
        }

        if (stats && stats.isDirectory()) {
          const indexFilePath = path.join(resolvedFile, 'index.html');
          if (fs.existsSync(indexFilePath)) {
            serveFile(indexFilePath, res);
            return;
          }
        }

        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"><title>404 Not Found</title></head>
  <body style="font-family: system-ui, sans-serif; text-align: center; padding: 64px 24px; background: #090A0E; color: #F4F4F6;">
    <h1>404 - Page Not Found</h1>
    <p style="color: #A0A5B5;">The requested path <code>${escapeHtml(reqUrl.pathname)}</code> does not exist.</p>
    <p style="margin-top: 20px;"><a href="/" style="color: #E6E4E1;">Return to Home</a></p>
  </body>
</html>`);
        return;
      }

      serveFile(resolvedFile, res);
    });
  });

  function serveFile(targetPath, res) {
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    const stream = fs.createReadStream(targetPath);
    res.writeHead(200, { 'Content-Type': contentType });
    stream.pipe(res);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error');
      }
    });
  }

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is in use, trying port ${port + 1}...`);
      createServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });

  server.listen(port, () => {
    console.log('\n==================================================');
    console.log('  QUBITHRS TECHNOLOGY SOLUTIONS Server');
    console.log('==================================================');
    console.log(`  Local URL:   http://localhost:${port}`);
    console.log('  Serving:     ' + ROOT_DIR);
    console.log('==================================================\n');
  });
}

createServer(DEFAULT_PORT);
