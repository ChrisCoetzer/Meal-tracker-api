import jwt from 'jsonwebtoken';
import { unauthorized } from '../utils/errors.js';

export function authenticate(req, res, next) {
  const authHeader = req.get('Authorization');

  if (!authHeader?.startsWith('Bearer ')) {
    return next(unauthorized('Missing bearer token'));
  }

  const token = authHeader.slice('Bearer '.length);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    next(unauthorized('Invalid or expired token'));
  }
}
