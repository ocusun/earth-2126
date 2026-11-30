import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let rootArgument = projectRoot;
let portArgument = process.env.PORT || '4174';

for (let index = 2; index < process.argv.length; index += 1) {
  const option = process.argv[index];
  if (option === '--help') {
    console.log('Usage: node scripts/serve.mjs [--port 4174] [--root .]');
    process.exit(0);
  }
  if (!['--port', '--root'].includes(option) || !process.argv[index + 1]) {
    console.error(`Unknown or incomplete option: ${option}`);
    process.exit(1);
  }
  const value = process.argv[++index];
  if (option === '--port') portArgument = value;
  else rootArgument = resolve(value);
}

const port = Number(portArgument);
if (!/^\d+$/.test(String(portArgument)) || !Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Port must be an integer between 1 and 65535.');
  process.exit(1);
}

const root = await realpath(rootArgument);
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8'
};

function isInsideRoot(path) {
  const suffix = relative(root, path);
  return suffix === '' || (!isAbsolute(suffix) && suffix !== '..' && !suffix.startsWith(`..${sep}`));
}

function reply(response, status, message, method) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(method === 'HEAD' ? undefined : message);
}

const server = createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD');
    reply(response, 405, 'Method not allowed', request.method);
    return;
  }
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\0') || pathname.includes('\\')) {
      reply(response, 400, 'Invalid path', request.method);
      return;
    }
    if (pathname === '/earth-2126') {
      response.writeHead(308, { Location: `/earth-2126/${url.search}` });
      response.end();
      return;
    }
    if (pathname.startsWith('/earth-2126/')) pathname = pathname.slice('/earth-2126'.length);
    if (pathname === '/') pathname = '/index.html';
    // Expose the same allowlisted site files as the production build.
    if (!(pathname === '/index.html' || /^\/(css|js|assets)\//.test(pathname))) {
      reply(response, 404, 'Not found', request.method);
      return;
    }
    if (pathname.split('/').some(segment => segment.startsWith('.'))) {
      reply(response, 404, 'Not found', request.method);
      return;
    }
    const path = await realpath(resolve(root, `.${pathname}`));
    if (!isInsideRoot(path)) {
      reply(response, 403, 'Forbidden', request.method);
      return;
    }
    const info = await stat(path);
    if (!info.isFile()) {
      reply(response, 404, 'Not found', request.method);
      return;
    }
    response.writeHead(200, {
      'Content-Type': mimeTypes[extname(path).toLowerCase()] || 'application/octet-stream',
      'Content-Length': info.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    if (request.method === 'HEAD') response.end();
    else createReadStream(path).on('error', () => response.destroy()).pipe(response);
  } catch (error) {
    const status = error instanceof URIError ? 400 : ['ENOENT', 'ENOTDIR'].includes(error.code) ? 404 : 500;
    reply(response, status, status === 400 ? 'Invalid path' : status === 404 ? 'Not found' : 'Server error', request.method);
  }
});

server.on('error', error => {
  console.error(`Preview failed: ${error.message}`);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  console.log(`Local: http://127.0.0.1:${port}/`);
  console.log(`Pages path: http://127.0.0.1:${port}/earth-2126/`);
  console.log(`Serving: ${root}`);
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
