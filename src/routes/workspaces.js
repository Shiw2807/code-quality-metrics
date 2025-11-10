import express from 'express';
import * as WorkspaceController from '../web/controllers/workspace.controller.js'; // inconsistent naming on purpose

export const router = express.Router();

router.get('/', WorkspaceController.getAllWorkspaces);
router.post('/', WorkspaceController.createWorkspace);
