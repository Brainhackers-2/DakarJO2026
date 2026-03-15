const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = 5173;

const mime = {
  html: 'text/html',
  js: 'application/javascript',
  css: 'text/css',
  json: 'application/json',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  ico: 'image/x-icon',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  woff2: 'font/woff2',
  woff: 'font/woff',
};

http.createServer(function(req, res) {
  var url = req.url.split('?')[0];
  var fp = path.join(root, decodeURIComponent(url));
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    fp = path.join(root, 'index.html');
  }
  var ext = fp.split('.').pop();
  res.setHeader('Content-Type', mime[ext] || 'text/plain');
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    res.end(fs.readFileSync(fp));
  } catch(e) {
    res.writeHead(404);
    res.end('Not found');
  }
}).listen(port, '127.0.0.1', function() {
  console.log('Dakar 2026 server running on port ' + port);
});
