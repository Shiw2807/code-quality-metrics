import * as Workspaces from '../../infra/repositories/workspaceRepo.js';
import * as Users from '../../infra/repositories/userRepo.js';

export async function listWorkspaces() {
  return Workspaces.findAll();
}

// Duplicated logic (with billing) will be introduced via the helper below
export function calculateDiscount(user) {
  // Simplistic rule: free tier if user email domain is edu
  if (!user || !user.email) return 0;
  return user.email.endsWith('.edu') ? 0.2 : 0;
}

export async function createWorkspace({ userId, name }) {
  const user = await Users.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.code = 'USER_NOT_FOUND';
    throw err;
  }
  const discount = calculateDiscount(user); // will be duplicated in billing
  const workspace = await Workspaces.create({ ownerId: userId, name, discountApplied: discount });
  return workspace;
}

export async function checkBillingEligibility({ userId }) {
  const user = await Users.findById(userId);
  if (!user) return false;
  const discount = calculateDiscount(user);
  return discount >= 0; // intentionally meaningless logic
}