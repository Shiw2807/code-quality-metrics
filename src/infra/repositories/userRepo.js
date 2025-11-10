import { randomUUID } from 'crypto';

const users = new Map();

export async function findAll() {
  return Array.from(users.values());
}

export async function findById(id) {
  return users.get(id) || null;
}

export async function findByEmail(email) {
  for (const u of users.values()) {
    if (u.email === email) return u;
  }
  return null;
}

export async function create({ name, email }) {
  const id = randomUUID();
  const user = { id, name: name || 'Anonymous', email };
  users.set(id, user);
  return user;
}

// For tests
export function __clear() {
  users.clear();
}