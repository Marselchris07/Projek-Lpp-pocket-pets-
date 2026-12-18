// Server Pocket Pets (multi pemain): tanpa library tambahan, cukup Node.js.
// Jalankan: node server.js  lalu buka http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const PLAYERS_DIR = path.join(DATA_DIR, 'players');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

fs.mkdirSync(PLAYERS_DIR, { recursive: true });

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

// Nama pemain -> nama file yang aman (huruf kecil, angka, _ dan -)
function playerFile(name) {
  if (typeof name !== 'string' || !/^[A-Za-z0-9 _-]{1,20}$/.test(name.trim())) return null;
  const slug = name.trim().toLowerCase().replace(/ /g, '_');
  return path.join(PLAYERS_DIR, slug + '.json');
}

function handleState(req, res, query) {
  const file = playerFile(query.get('player'));
  if (!file) return sendJson(res, 400, { error: 'Nama pemain tidak valid' });

  if (req.method === 'GET') {
    fs.readFile(file, 'utf8', (err, text) => {
      if (err) return sendJson(res, 404, { error: 'Belum ada data tersimpan' });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(text);
    });
  } else if (req.method === 'PUT') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 5e6) req.destroy(); // batas 5 MB
    });
    req.on('end', () => {
      let data;
      try { data = JSON.parse(body); } catch (e) { return sendJson(res, 400, { error: 'JSON tidak valid' }); }
      if (!data || !Array.isArray(data.pets) || !Array.isArray(data.accounts) || !data.bank) {
        return sendJson(res, 400, { error: 'Format data salah' });
      }
      data.player = query.get('player').trim();
      const tmp = file + '.tmp';
      fs.writeFile(tmp, JSON.stringify(data, null, 2), err => {
        if (err) return sendJson(res, 500, { error: 'Gagal menulis file' });
        fs.rename(tmp, file, err2 => {
          if (err2) return sendJson(res, 500, { error: 'Gagal menyimpan' });
          sendJson(res, 200, { ok: true });
        });
      });
    });
  } else {
    sendJson(res, 405, { error: 'Method tidak didukung' });
  }
}

function handleLeaderboard(req, res) {
  fs.readdir(PLAYERS_DIR, (err, files) => {
    if (err) return sendJson(res, 500, { error: 'Gagal membaca data' });
    const rows = [];
    files.filter(f => f.endsWith('.json')).forEach(f => {
      try {
        const d = JSON.parse(fs.readFileSync(path.join(PLAYERS_DIR, f), 'utf8'));
        const inPets = d.accounts.reduce((s, a) => s + a.balance, 0);
        rows.push({
          name: d.player || f.replace('.json', ''),
          day: d.day,
          pets: d.pets.length,
          total: Math.round((d.bank.balance + inPets) * 100) / 100
        });
      } catch (e) { /* lewati file yang rusak */ }
    });
    rows.sort((a, b) => b.total - a.total);
    sendJson(res, 200, rows);
  });
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const rel = urlPath === '/' ? 'index.html' : urlPath;
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end('Dilarang'); }
  fs.readFile(file, (err, content) => {
    if (err) { res.writeHead(404); return res.end('Tidak ditemukan'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(content);
  });
}

http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/api/state') return handleState(req, res, u.searchParams);
  if (u.pathname === '/api/leaderboard') return handleLeaderboard(req, res);
  serveStatic(req, res);
}).listen(PORT, () => {
  console.log('Pocket Pets jalan di http://localhost:' + PORT);
});
