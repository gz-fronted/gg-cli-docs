import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const environments = JSON.parse(
  readFileSync(new URL('../config/environments.json', import.meta.url), 'utf8'),
);
const target = process.argv[2] ?? 'public';
if (!Object.hasOwn(environments, target)) {
  throw new Error(`不支持的文档预览环境：${target}`);
}
const environment = environments[target];
const root = resolve(environment.outputPath);
const basePath = (process.env.DOCS_BASE ?? environment.base).replace(/^\/+|\/+$/g, '');
const base = basePath ? `/${basePath}/` : '/';
const port = Number(process.env.PORT || 8000);
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

createServer((request, response) => {
  const url = new URL(request.url || '/', 'http://127.0.0.1');
  if (basePath && url.pathname === base.slice(0, -1)) {
    response.writeHead(302, { Location: base + url.search }).end();
    return;
  }
  if (!url.pathname.startsWith(base)) {
    response.writeHead(404).end('Not found');
    return;
  }
  const pathname = decodeURIComponent(url.pathname.slice(base.length));
  let target = resolve(join(root, pathname));

  if (target !== root && !target.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, 'index.html');
  } else if (!extname(target) && existsSync(join(target, 'index.html'))) {
    target = join(target, 'index.html');
  }

  if (!existsSync(target)) {
    if (extname(target)) {
      response.writeHead(404).end('Not found');
      return;
    }
    target = join(root, 'index.html');
  }

  response.writeHead(200, {
    'Cache-Control': 'no-store',
    'Content-Type': mimeTypes[extname(target)] || 'application/octet-stream',
  });
  createReadStream(target).pipe(response);
}).listen(port, '127.0.0.1');
