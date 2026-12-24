const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const root = process.argv[2];
const chrome = process.argv[3];
const profile = process.argv[4];
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const file = path.join(root, rel);
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
server.listen(0, '127.0.0.1', () => {
  const port = server.address().port;
  const args = ['--headless=new', '--disable-gpu', '--no-sandbox', '--no-first-run', '--disable-extensions', '--disable-background-networking',
    '--virtual-time-budget=2000', '--window-size=1440,900', `--user-data-dir=${profile}`, '--screenshot=' + path.join(path.dirname(profile), 'desktop.png'),
    `http://127.0.0.1:${port}/?p=0&screenshot=1`];
  const child = spawn(chrome, args, { stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '', err = '';
  child.stdout.on('data', d => out += d);
  child.stderr.on('data', d => err += d);
  const timer = setTimeout(() => { child.kill(); console.log('TIMEOUT'); }, 25000);
  child.on('close', code => {
    clearTimeout(timer);
    console.log('chrome exit', code, 'stdout bytes', out.length, 'stderr bytes', err.length);
    const png = path.join(path.dirname(profile), 'desktop.png');
    console.log('screenshot exists', fs.existsSync(png), fs.existsSync(png) ? fs.statSync(png).size : 0);
    server.close();
    setTimeout(() => process.exit(0), 100);
  });
});
