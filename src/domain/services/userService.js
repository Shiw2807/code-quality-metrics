import * as Users from '../../infra/repositories/userRepo.js';

export async function listUsers() {
  return Users.findAll();
}

export async function createUser({ name, email }) {
  const existing = await Users.findByEmail(email);
  if (existing) {
    const err = new Error('Email already exists');
    err.code = 'DUPLICATE_EMAIL';
    throw err;
  }
  return Users.create({ name, email });
}