import express from 'express';
import * as WorkspaceController from '../web/controllers/workspace.controller.js'; // inconsistent naming on purpose
import { parsePagination, requireFields } from '../web/middleware/validate.js';

export const router = express.Router();

router.get('/', parsePagination, WorkspaceController.getAllWorkspaces);
router.post('/', requireFields(['user_id', 'workspaceName']), WorkspaceController.createWorkspace);
