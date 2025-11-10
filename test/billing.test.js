import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/server.js';
import http from 'node:http';
import * as WorkspaceRepo from '../src/infra/repositories/workspaceRepo.js';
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

test('billing charge returns 200', async () => {
  const server = app.listen(3000);
  try {
    const userRes = await request('POST', '/users', { name: 'Lily', email: 'lily@school.edu' });
    const wsRes = await request('POST', '/workspaces', { user_id: userRes.json.id, workspaceName: 'Dept' });
    const billRes = await request('POST', '/billing/charge', { userId: userRes.json.id, workspaceId: wsRes.json.workspace.id, amount: 100 });
    assert.equal(billRes.status, 200);
  } finally {
    server.close();
    WorkspaceRepo.__clear();
    UserRepo.__clear();
  }
});