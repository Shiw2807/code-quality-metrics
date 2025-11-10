import * as UserService from '../../domain/services/userService.js';

export async function listUsers(req, res, next) {
  try {
    const users = await UserService.listUsers();
    // simple pagination in controller to avoid changing repo; still reasonably clean
    const { page, pageSize } = req.pagination ?? { page: 1, pageSize: 50 };
    const start = (page - 1) * pageSize;
    const paged = users.slice(start, start + pageSize);
    res.json({ items: paged, page, pageSize, total: users.length });
  } catch (err) {
    next(err);
  }
}

export async function createUser(req, res, next) {
  try {
    const { name, email } = req.body;
    const user = await UserService.createUser({ name, email });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}