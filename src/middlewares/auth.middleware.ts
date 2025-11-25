import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthenticatedRequest } from '../types/common.types';
import { AuthenticationError, AuthorizationError } from '../types/errors.types';
import { jwtSecret } from '../config/env.config';

/**
 * JWT token payload interface
 */
interface JwtPayload {
  id: string;
  email: string;
  role?: string;
  [key: string]: any;
}

/**
 * Authentication middleware
 * Verifies JWT token and attaches user information to request object
 * 
 * @example
 * router.get('/profile', authenticate, getProfile);
 */
export const authenticate = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    if (!token) {
      throw new AuthenticationError('No token provided');
    }

    // Verify token
    const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

    // Attach user info to request object
    req.user = {
      ...decoded,
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(new AuthenticationError('Invalid token'));
      return;
    }
    
    if (error instanceof jwt.TokenExpiredError) {
      next(new AuthenticationError('Token expired'));
      return;
    }

    next(error);
  }
};

/**
 * Authorization middleware factory
 * Checks if user has required role(s)
 * 
 * @param roles Array of allowed roles
 * @returns Express middleware function
 * 
 * @example
 * router.delete('/users/:id', authenticate, authorize(['admin']), deleteUser);
 */
export const authorize = (roles: string[] = []) => {
  return (
    req: AuthenticatedRequest,
    _res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      next(new AuthenticationError('Authentication required'));
      return;
    }

    // If no roles specified, allow any authenticated user
    if (roles.length === 0) {
      next();
      return;
    }

    // Check if user has required role
    if (!req.user.role || !roles.includes(req.user.role)) {
      next(
        new AuthorizationError(
          'You do not have permission to access this resource'
        )
      );
      return;
    }

    next();
  };
};

/**
 * Optional authentication middleware
 * Verifies token if present, but doesn't fail if missing
 * Useful for endpoints that work for both authenticated and unauthenticated users
 */
export const optionalAuthenticate = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      
      try {
        const decoded = jwt.verify(token, jwtSecret) as JwtPayload;
        req.user = {
          ...decoded,
          id: decoded.id,
          email: decoded.email,
          role: decoded.role,
        };
      } catch (error) {
        // Token invalid, but continue without user
        // This allows the endpoint to work for both authenticated and unauthenticated users
      }
    }
    
    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};

