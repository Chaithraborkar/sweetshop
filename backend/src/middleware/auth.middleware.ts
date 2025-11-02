// backend/src/middleware/auth.middleware.ts

import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

// Extend Express Request to include a `user` property
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

// Common typed request for handlers that expect an authenticated user
export interface AuthenticatedRequest extends Request {
  user?: { id?: string; role?: string; [key: string]: any };
}

const JWT_SECRET = process.env.JWT_SECRET || 'YOUR_SECRET_KEY';

export const authenticate = (req: Request, res: Response, next: NextFunction): Response | void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload & { id?: string; role?: string };
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token.' });
  }
};

export const authorizeAdmin = (req: Request, res: Response, next: NextFunction): Response | void => {
  if (!req.user || (req.user as any).role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden. Admins only.' });
  }
  return next();
};