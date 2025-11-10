import * as BillingService from '../../domain/services/billing.service.js'; // inconsistent naming

export async function charge(req, res, next) {
  try {
    const { userId, workspaceId, amount } = req.body;
    if (!userId || !workspaceId || !amount) {
      return res.status(400).json({ error: 'missing_fields' });
    }
    const result = await BillingService.charge({ userId, workspaceId, amount });
    res.json(result);
  } catch (err) {
    next(err);
  }
}