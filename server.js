const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DEFAULT_PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = path.resolve(__dirname);
const DATA_DIR = path.resolve(process.env.QUBITHRS_DATA_DIR || path.join(ROOT_DIR, 'data'));
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.jsonl');
const TRUST_PROXY = process.env.TRUST_PROXY === 'true';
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
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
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

function getClientIp(req) {
  if (TRUST_PROXY && req.headers['x-forwarded-for']) {
    return String(req.headers['x-forwarded-for']).split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  // Prune expired windows to prevent unbounded memory growth
  if (rateBucket.size > 500) {
    for (const [key, val] of rateBucket.entries()) {
      if (now > val.resetAt) rateBucket.delete(key);
    }
  }
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function handleContactPost(req, res) {
  const ip = getClientIp(req);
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
      sendJson(res, 400, { ok: false, error: 'Please provide a valid name (1-120 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!message || message.length > 4000) {
      sendJson(res, 400, { ok: false, error: 'Please provide project details (1-4000 characters).' });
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

function isWithinRoot(targetPath) {
  const rel = path.relative(ROOT_DIR, targetPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function createServer(port) {
  const server = http.createServer((req, res) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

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
    const blockedDirs = [
      DATA_DIR,
      path.join(ROOT_DIR, 'data'),
      path.join(ROOT_DIR, 'tests'),
      path.join(ROOT_DIR, 'node_modules')
    ];
    const isBlockedDir = blockedDirs.some((dir) => {
      const rel = path.relative(dir, resolvedFile);
      return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
    });
    const relFromRoot = path.relative(ROOT_DIR, resolvedFile);
    const hasDotSegment = relFromRoot.split(path.sep).some((seg) => seg.startsWith('.'));

    if (!isWithinRoot(resolvedFile) || isBlockedDir || hasDotSegment) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    fs.stat(resolvedFile, (err, stats) => {
      if (err || !stats.isFile()) {
        const htmlFilePath = resolvedFile + '.html';
        if (fs.existsSync(htmlFilePath) && fs.statSync(htmlFilePath).isFile()) {
          serveFile(htmlFilePath, fs.statSync(htmlFilePath), req, res);
          return;
        }

        if (stats && stats.isDirectory()) {
          const indexFilePath = path.join(resolvedFile, 'index.html');
          if (fs.existsSync(indexFilePath)) {
            serveFile(indexFilePath, fs.statSync(indexFilePath), req, res);
            return;
          }
        }

        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"><title>404 Not Found</title></head>
  <body style="font-family: system-ui, sans-serif; text-align: center; padding: 64px 24px; background: #090A0E; color: #F4F4F6;">
    <h1>404 - Page Not Found</h1>
    <p style="color: #A0A5B5;">The requested URL <code>${escapeHtml(reqUrl.pathname)}</code> was not found.</p>
    <p style="margin-top: 20px;"><a href="/" style="color: #E6E4E1;">Return to Home</a></p>
  </body>
</html>`);
        return;
      }

      serveFile(resolvedFile, stats, req, res);
    });
  });

  function serveFile(targetPath, stats, req, res) {
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const totalSize = stats.size;
    const rangeHeader = req.headers.range;

    if (rangeHeader && totalSize > 0) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
        res.end();
        return;
      }
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), totalSize - 1) : totalSize - 1;
      if (start >= totalSize || end < start) {
        res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(targetPath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': totalSize,
      'Accept-Ranges': 'bytes'
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(targetPath);
    stream.pipe(res);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error');
      }
    });
  }

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE' && port !== 0) {
      console.log(`Port ${port} is in use, trying port ${port + 1}...`);
      createServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });

  server.listen(port, () => {
    const actualPort = server.address().port;
    console.log(`LISTENING_PORT=${actualPort}`);
    console.log('\n==================================================');
    console.log('  QUBITHRS TECHNOLOGY SOLUTIONS Development Server');
    console.log('==================================================');
    console.log(`  Local URL:   http://localhost:${actualPort}`);
    console.log('  Serving:     ' + ROOT_DIR);
    console.log('==================================================\n');
  });
}

createServer(DEFAULT_PORT);
