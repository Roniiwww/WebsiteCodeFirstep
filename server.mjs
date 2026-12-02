import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local .env variables silently when present (never log secret values)
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch {
    // Ignore optional .env parse issues
  }
}

let apiHandlers = null;
try {
  apiHandlers = await import('./api/_lib/handlers.ts');
} catch {
  apiHandlers = null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon'
};

function readBodyBuffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

async function handleApiRequest(req, res, urlObj) {
  const pathname = urlObj.pathname;
  if (req.method === 'GET' && pathname === '/api/config') {
    const googleMapsApiKey = String(
      process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || ''
    ).trim();
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    return res.end(JSON.stringify({ googleMapsApiKey }));
  }

  if (!apiHandlers) {
    return sendJson(res, 503, { success: false, error: 'API handlers unavailable in this runtime.' });
  }

  try {
    if (req.method === 'GET' && pathname === '/api/checkout-session') {
      const sessionId = urlObj.searchParams.get('session_id') || '';
      const result = await apiHandlers.handleGetCheckoutSession(sessionId, process.env);
      return sendJson(res, result.status, result.body);
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { success: false, error: 'Method not allowed' });
    }

    const rawBuf = await readBodyBuffer(req);

    if (pathname === '/api/stripe-webhook') {
      const sig = String(req.headers['stripe-signature'] || '');
      const result = await apiHandlers.handleStripeWebhook(rawBuf, sig, process.env);
      return sendJson(res, result.status, result.body);
    }

    let parsed = {};
    try {
      const text = rawBuf.toString('utf8').trim();
      parsed = text ? JSON.parse(text) : {};
    } catch {
      return sendJson(res, 400, { success: false, error: 'Invalid JSON request body' });
    }

    if (pathname === '/api/send-code') {
      const result = await apiHandlers.handleSendCode(parsed, process.env);
      return sendJson(res, result.status, result.body);
    }
    if (pathname === '/api/contact') {
      const result = await apiHandlers.handleContact(parsed, process.env);
      return sendJson(res, result.status, result.body);
    }
    if (pathname === '/api/donation') {
      const result = await apiHandlers.handleDonation(parsed, process.env);
      return sendJson(res, result.status, result.body);
    }
    if (pathname === '/api/store-receipt') {
      const result = await apiHandlers.handleStoreReceipt(parsed, process.env);
      return sendJson(res, result.status, result.body);
    }
    if (pathname === '/api/create-checkout-session') {
      const origin = `http://${req.headers.host || '127.0.0.1:4173'}`;
      const result = await apiHandlers.handleCreateCheckoutSession(parsed, origin, process.env);
      return sendJson(res, result.status, result.body);
    }

    return sendJson(res, 404, { success: false, error: 'Unknown API endpoint' });
  } catch (err) {
    return sendJson(res, 500, { success: false, error: err?.message || 'Internal server error' });
  }
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  let pathname = decodeURIComponent(urlObj.pathname);

  if (pathname.startsWith('/api/')) {
    return handleApiRequest(req, res, urlObj);
  }

  if (pathname === '/') pathname = '/index.html';

  const safeRel = pathname.replace(/^\/+/, '');
  let targetPath = path.resolve(__dirname, safeRel);
  if (!targetPath.startsWith(__dirname + path.sep) && targetPath !== __dirname) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
    const htmlCandidate = path.resolve(__dirname, `${safeRel}.html`);
    if (htmlCandidate.startsWith(__dirname + path.sep) && fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
      targetPath = htmlCandidate;
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
  }

  const ext = path.extname(targetPath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': mime });
  fs.createReadStream(targetPath).pipe(res);
});

const PORT = Number(process.env.PORT) || 4173;
server.listen(PORT, '127.0.0.1', () => {
  console.log(`GiveBack static HTML server running at http://127.0.0.1:${PORT}`);
});
