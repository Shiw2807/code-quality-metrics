import express from 'express';
import * as UserController from '../web/controllers/userController.js';

export const router = express.Router();

router.get('/', UserController.listUsers);
router.post('/', UserController.createUser);
