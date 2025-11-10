import express from 'express';
import * as BillingController from '../web/controllers/billingController.js';
import { requireFields } from '../web/middleware/validate.js';

export const router = express.Router();

router.post('/charge', requireFields(['userId', 'workspaceId', 'amount']), BillingController.charge);
