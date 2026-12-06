const assert = require('assert');
const fs = require('fs');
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

function req(port, method, reqPath, body) {
  return new Promise((resolve, reject) => {
    const headers = body ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) } : {};
    const r = http.request({ hostname: '127.0.0.1', port, path: reqPath, method, headers }, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    r.on('error', reject);
    if (body) r.write(body);
    r.end();
  });
}

async function checkLiveServer() {
  const testPort = 3199;
  const srv = spawn(process.execPath, [path.join(ROOT, 'server.js')], {
    cwd: ROOT,
    env: { ...process.env, PORT: String(testPort) },
    stdio: 'ignore'
  });

  await new Promise((r) => setTimeout(r, 700));
  try {
    for (const p of ['/index.html', '/about.html', '/industries.html', '/portfolio.html', '/service-detail.html', '/contact.html', '/api/health']) {
      const res = await req(testPort, 'GET', p);
      assert.strictEqual(res.status, 200, `Expected 200 for ${p}, got ${res.status}`);
    }

    const bad = await req(testPort, 'POST', '/api/contact', JSON.stringify({ name: 'Test', email: 'not-an-email', message: 'Hi' }));
    assert.strictEqual(bad.status, 400, 'Invalid email should return 400');

    const ok = await req(testPort, 'POST', '/api/contact', JSON.stringify({ name: 'Smoke Test', email: 'smoke@example.com', service: 'software-web', message: 'Automated test inquiry' }));
    assert.strictEqual(ok.status, 201, `Valid contact POST should return 201, got ${ok.status}`);

    const priv = await req(testPort, 'GET', '/data/inquiries.jsonl');
    assert.strictEqual(priv.status, 403, 'Private data/ directory must return 403');

    const notFound = await req(testPort, 'GET', '/nonexistent-test-page');
    assert.strictEqual(notFound.status, 404, 'Unknown path should return 404');

    console.log('[PASS] Live server routes, contact API validation/persistence, and security checks passed');
  } finally {
    srv.kill();
    fs.rmSync(path.join(ROOT, 'data'), { recursive: true, force: true });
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
