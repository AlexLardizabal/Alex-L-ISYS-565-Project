// server.js — Smart Restaurant mock server
// Serves Presentation.html AND handles POST /api/orders
// Run: node server.js   then open http://localhost:3000

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = 3000;

http.createServer((req, res) => {
  // ── CORS pre-flight ──────────────────────────────────
  res.setHeader('Access-Control-Allow-Origin',  '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  // ── Mock API endpoint ─────────────────────────────────
  if (req.method === 'POST' && req.url === '/api/orders') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const orderId = 'PTR-' + Math.floor(2842 + Math.random() * 600);
      const txnId   = 'tx_'  + Math.random().toString(36).slice(2, 14);
      const delay   = 80 + Math.random() * 140;          // simulate network latency

      setTimeout(() => {
        const payload = JSON.stringify({
          success: true,
          orderId,
          txnId,
          eta:     12,
          status:  200,
          message: `Order received — see you in 12 minutes!`,
          serverMs: Math.round(delay),
        });
        res.writeHead(200, {
          'Content-Type':  'application/json',
          'X-Order-Id':    orderId,
          'X-Powered-By':  'SmartRestaurant/1.0',
        });
        res.end(payload);
        console.log(`  [${new Date().toLocaleTimeString()}]  POST /api/orders → 200  ${orderId}`);
      }, delay);
    });
    return;
  }

  // ── Static file serving ───────────────────────────────
  let filePath = req.url === '/' ? '/Presentation.html' : req.url;
  filePath = path.join(__dirname, filePath);

  const mime = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.json':'application/json' };
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'text/plain' });
    res.end(data);
  });

}).listen(PORT, () => {
  console.log('\n  Smart Restaurant — Mock Server');
  console.log('  ──────────────────────────────');
  console.log(`  http://localhost:${PORT}`);
  console.log('\n  POST /api/orders  →  JSON response (real HTTP)');
  console.log('  Open DevTools → Network tab to see the request\n');
});
