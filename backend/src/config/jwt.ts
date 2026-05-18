import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'your_super_secret_key';
const EXPIRATION = process.env.JWT_EXPIRATION || '30m';
const REFRESH_EXPIRATION = process.env.JWT_REFRESH_EXPIRATION || '7d';

export interface JWTPayload {
  id: string;
  email: string;
}

export const generateToken = (payload: JWTPayload): string => {
  return jwt.sign(payload as any, SECRET as any, {
    expiresIn: EXPIRATION,
  } as any);
};

export const generateRefreshToken = (payload: JWTPayload): string => {
  return jwt.sign(payload as any, SECRET as any, {
    expiresIn: REFRESH_EXPIRATION,
  } as any);
};

export const verifyToken = (token: string): JWTPayload => {
  try {
    return jwt.verify(token, SECRET) as JWTPayload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};
