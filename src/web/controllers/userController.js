import * as UserService from '../../domain/services/userService.js';

export async function listUsers(req, res, next) {
  try {
    const users = await UserService.listUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

export async function createUser(req, res, next) {
  try {
    const { name, email } = req.body;
    // minimal validation (intentionally weak)
    if (!email) return res.status(400).json({ error: 'email required' });
    const user = await UserService.createUser({ name, email });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}