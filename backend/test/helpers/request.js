import http from 'http';
import { createApp } from '../../src/app.js';

let server = null;
let baseUrl = '';

export async function startTestServer() {
  const app = createApp({ corsOrigin: '*' });
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
}

export async function stopTestServer() {
  if (!server) return;
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
  server = null;
  baseUrl = '';
}

async function invoke(method, path, body) {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  return { status: res.status, body: data };
}

export default function request() {
  return {
    post: (path) => ({
      send: (body) => invoke('POST', path, body),
    }),
    patch: (path) => ({
      send: (body) => invoke('PATCH', path, body),
    }),
    get: (path) => invoke('GET', path),
  };
}
