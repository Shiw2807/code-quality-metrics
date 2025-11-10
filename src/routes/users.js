import express from 'express';
import * as UserController from '../web/controllers/userController.js';
import { parsePagination, requireFields } from '../web/middleware/validate.js';

export const router = express.Router();

router.get('/', parsePagination, UserController.listUsers);
router.post('/', requireFields(['email']), UserController.createUser);
