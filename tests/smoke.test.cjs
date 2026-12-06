const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

function checkJsSyntax() {
  const jsFiles = [
    'server.js',
    'scripts/data.js',
    'scripts/main.js',
    'scripts/contact.js',
    'scripts/modal.js',
    'scripts/service-detail-clean.js'
  ];
  for (const rel of jsFiles) {
    execFileSync(process.execPath, ['-c', path.join(ROOT, rel)], { stdio: 'pipe' });
  }
  console.log('[PASS] JS syntax valid across', jsFiles.length, 'files');
}

function checkCssBrackets() {
  const cssFiles = ['styles/main.css', 'styles/components.css', 'styles/responsive.css', 'styles/service-clean.css'];
  for (const rel of cssFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    let bal = 0;
    for (const ch of content) {
      if (ch === '{') bal++;
      if (ch === '}') bal--;
    }
    assert.strictEqual(bal, 0, `CSS bracket mismatch in ${rel}: ${bal}`);
  }
  console.log('[PASS] CSS bracket balance = 0 across', cssFiles.length, 'files');
}

function checkHtmlAndAssets() {
  const pages = ['index.html', 'about.html', 'industries.html', 'portfolio.html', 'service-detail.html', 'contact.html'];
  for (const p of pages) {
    const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
    const refs = [
      ...[...html.matchAll(/<script[^>]+src=["']([^"'?]+)/g)].map(m => m[1]),
      ...[...html.matchAll(/<link[^>]+href=["']([^"'?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http')),
      ...[...html.matchAll(/href=["']([^"'#?]+)/g)].map(m => m[1]).filter(x => x.endsWith('.html')),
      ...[...html.matchAll(/src=["']([^"'?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http'))
    ];
    for (const ref of refs) {
      assert.ok(fs.existsSync(path.join(ROOT, ref)), `Missing asset/link "${ref}" referenced in ${p}`);
    }
  }

  const dataJs = fs.readFileSync(path.join(ROOT, 'scripts/data.js'), 'utf8');
  const dataImages = [...dataJs.matchAll(/["'](assets\/images\/[^"']+)["']/g)].map(m => m[1]);
  for (const img of dataImages) {
    assert.ok(fs.existsSync(path.join(ROOT, img)), `Missing image "${img}" referenced in scripts/data.js`);
  }
  console.log('[PASS] All HTML links, scripts, media, and data.js assets exist on disk');
}

function req(port, method, reqPath, body, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const headers = {
      ...extraHeaders,
      ...(body ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } : {})
    };
    const r = http.request({ hostname: '127.0.0.1', port, path: reqPath, method, headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks).toString('utf8')
      }));
    });
    r.on('error', reject);
    if (body) r.write(body);
    r.end();
  });
}

function startIsolatedServer(tempDataDir) {
  return new Promise((resolve, reject) => {
    const srv = spawn(process.execPath, [path.join(ROOT, 'server.js')], {
      cwd: ROOT,
      env: { ...process.env, PORT: '0', QUBITHRS_DATA_DIR: tempDataDir },
      stdio: ['ignore', 'pipe', 'pipe']
    });

    let stdout = '';
    const timer = setTimeout(() => {
      srv.kill();
      reject(new Error('Server failed to start within 5s'));
    }, 5000);

    srv.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
      const m = /LISTENING_PORT=(\d+)/.exec(stdout);
      if (m) {
        clearTimeout(timer);
        resolve({ srv, port: Number(m[1]) });
      }
    });

    srv.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

async function checkLiveServer() {
  const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'qubithrs-test-'));
  const prodDataFile = path.join(ROOT, 'data', 'inquiries.jsonl');
  const hadProdData = fs.existsSync(prodDataFile);
  const prodDataBefore = hadProdData ? fs.readFileSync(prodDataFile, 'utf8') : null;

  const { srv, port } = await startIsolatedServer(tempDataDir);

  try {
    for (const p of ['/index.html', '/about.html', '/industries.html', '/portfolio.html', '/service-detail.html', '/contact.html', '/api/health']) {
      const res = await req(port, 'GET', p);
      assert.strictEqual(res.status, 200, `Expected 200 for ${p}, got ${res.status}`);
    }

    const bad = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Test', email: 'not-an-email', message: 'Hi' }));
    assert.strictEqual(bad.status, 400, 'Invalid email should return 400');

    const ok = await req(port, 'POST', '/api/contact', JSON.stringify({ name: 'Smoke Test', email: 'smoke@example.com', service: 'software-web', message: 'Isolated test inquiry' }));
    assert.strictEqual(ok.status, 201, `Valid contact POST should return 201, got ${ok.status}`);

    // Verify inquiry was written to isolated tempDataDir, NOT repo data/
    const tempInquiries = fs.readFileSync(path.join(tempDataDir, 'inquiries.jsonl'), 'utf8');
    assert.ok(tempInquiries.includes('Isolated test inquiry'), 'Test inquiry should be stored in tempDataDir');

    if (hadProdData) {
      assert.strictEqual(fs.readFileSync(prodDataFile, 'utf8'), prodDataBefore, 'Existing repo inquiries must never be modified or deleted');
    }

    // Verify HTTP 206 byte-range video streaming
    const rangeRes = await req(port, 'GET', '/assets/videos/hero-combined-enterprise.mp4', null, { Range: 'bytes=0-1023' });
    assert.strictEqual(rangeRes.status, 206, `Expected 206 Partial Content for Range request, got ${rangeRes.status}`);

    const priv = await req(port, 'GET', '/data/inquiries.jsonl');
    assert.strictEqual(priv.status, 403, 'Private data/ directory must return 403');

    const notFound = await req(port, 'GET', '/nonexistent-test-page');
    assert.strictEqual(notFound.status, 404, 'Unknown path should return 404');

    console.log('[PASS] Isolated live server, 206 byte-range, contact API, and data-preservation checks passed');
  } finally {
    srv.kill();
    fs.rmSync(tempDataDir, { recursive: true, force: true });
  }
}

(async () => {
  checkJsSyntax();
  checkCssBrackets();
  checkHtmlAndAssets();
  await checkLiveServer();
  console.log('\nALL SMOKE TESTS PASSED');
})().catch((err) => {
  console.error('[FAIL]', err);
  process.exit(1);
});
