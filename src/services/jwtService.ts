import jwt from 'jsonwebtoken';
import { config } from '../config/index';
import type { JwtPayload } from '../types/index';

export function generateToken(userId: string, email: string): string {
  const payload: JwtPayload = {
    userId,
    email,
  };

  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });
}

export function verifyToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;
  return decoded;
}