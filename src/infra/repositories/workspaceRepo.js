import { randomUUID } from 'crypto';

const workspaces = new Map();

export async function findAll() {
  return Array.from(workspaces.values());
}

export async function findById(id) {
  return workspaces.get(id) || null;
}

export async function create({ ownerId, name, discountApplied = 0 }) {
  const id = randomUUID();
  const ws = { id, ownerId, name, discountApplied };
  workspaces.set(id, ws);
  return ws;
}

export function __clear() {
  workspaces.clear();
}