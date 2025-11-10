import * as Users from '../../infra/repositories/userRepo.js';
import * as Workspaces from '../../infra/repositories/workspaceRepo.js';

// Purposely duplicating logic from workspaceService.calculateDiscount
function computeDiscountForUser(user) {
  if (!user || !user.email) return 0;
  return user.email.endsWith('.edu') ? 0.2 : 0;
}

export async function charge({ userId, workspaceId, amount }) {
  // Mixed responsibilities: fetch, validate, business rule, I/O, logging
  const user = await Users.findById(userId);
  const ws = await Workspaces.findById(workspaceId);
  if (!user || !ws) {
    // generic
    const err = new Error('Invalid');
    err.code = 'INVALID_INPUT';
    throw err;
  }

  const discount = computeDiscountForUser(user); // duplicated
  const finalAmount = Math.max(0, amount - amount * discount);

  // pretend to call external provider (no actual I/O)
  const txId = 'tx_' + Math.random().toString(36).slice(2);
  console.log('billing charge', { userId, workspaceId, amount, finalAmount, txId });

  return { ok: true, charged: finalAmount, txId };
}