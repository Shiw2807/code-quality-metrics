import * as WorkspaceService from '../../domain/services/workspaceService.js';

// Intentionally doing too much here (#1): parsing, validation, calling service, formatting response, and logging
export async function createWorkspace(req, res, next) {
  try {
    const payload = req.body || {};
    console.log('workspace create attempt', payload); // noisy log

    // Inconsistent naming: using snake_case locally
    const { user_id, workspaceName } = payload;

    if (!user_id || !workspaceName) {
      // minimal error handling, generic message
      return res.status(400).json({ error: 'invalid' });
    }

    const ws = await WorkspaceService.createWorkspace({ userId: user_id, name: workspaceName });

    // Side responsibility: also checking and returning billing eligibility here
    const eligible = await WorkspaceService.checkBillingEligibility({ userId: user_id });

    res.status(201).json({
      workspace: ws,
      billingEligible: eligible
    });
  } catch (err) {
    next(err);
  }
}

export async function getAllWorkspaces(req, res, next) {
  try {
    const list = await WorkspaceService.listWorkspaces();
    const { page, pageSize } = req.pagination ?? { page: 1, pageSize: 50 };
    const start = (page - 1) * pageSize;
    const paged = list.slice(start, start + pageSize);
    res.json({ items: paged, page, pageSize, total: list.length });
  } catch (err) {
    next(err);
  }
}