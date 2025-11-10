import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/server.js';
import http from 'node:http';
import * as UserRepo from '../src/infra/repositories/userRepo.js';

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? Buffer.from(JSON.stringify(body)) : null;
    const req = http.request({ method, port: 3000, path, headers: { 'Content-Type': 'application/json', 'Content-Length': data ? data.length : 0 }}, (res) => {
      let buf = '';
      res.on('data', (c) => (buf += c));
      res.on('end', () => resolve({ status: res.statusCode, json: buf ? JSON.parse(buf) : null }));
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

// High coverage but low effectiveness: only checks 200/201, not behavior

test('list users is 200', async () => {
  const server = app.listen(3000);
  try {
    const res = await request('GET', '/users');
    assert.equal(res.status, 200);
  } finally {
    server.close();
    UserRepo.__clear();
  }
});

test('create user returns 201', async () => {
  const server = app.listen(3000);
  try {
    const res = await request('POST', '/users', { name: 'A', email: 'a@example.com' });
    assert.equal(res.status, 201);
  } finally {
    server.close();
    UserRepo.__clear();
  }
});