// backend/src/controllers/auth.controller.ts

import { Request, Response } from 'express';
import * as authService from '../services/auth.service';

// POST /api/auth/register
export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { username, password } = req.body;
    const user = await authService.registerUser(username, password);
    return res.status(201).json(user);
  } catch (error) {
    const err = error as any;
    return res.status(400).json({ error: err.message || 'Registration failed' });
  }
};

// POST /api/auth/login
export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { username, password } = req.body;
    const result = await authService.loginUser(username, password);
    return res.status(200).json(result);
  } catch (error) {
    const err = error as any;
    return res.status(400).json({ error: err.message || 'Login failed' });
  }
};
