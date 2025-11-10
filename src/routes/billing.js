import express from 'express';
import * as BillingController from '../web/controllers/billingController.js';

export const router = express.Router();

router.post('/charge', BillingController.charge);
