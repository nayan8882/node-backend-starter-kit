import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/errors.types';
import { ResponseFormatter } from '../utils/response.formatter';
import { logger } from '../utils/logger';
import { nodeEnv } from '../config/env.config';
import mongoose from 'mongoose';

/**
 * Global error handling middleware
 * Catches all errors and formats them into consistent API responses
 * Follows Express error handling pattern
 */
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction
): Response | void => {
  // Log error for debugging
  logger.error('Error occurred:', {
    message: err.message,
    stack: nodeEnv === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method,
  });

  // Handle known AppError instances
  if (err instanceof AppError) {
    return ResponseFormatter.error(
      res,
      err.message,
      err.statusCode,
      err.code
    );
  }

  // Handle Mongoose validation errors
  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors).map((e) => e.message);
    return ResponseFormatter.error(
      res,
      'Validation failed',
      400,
      messages.join(', ')
    );
  }

  // Handle Mongoose cast errors (invalid ObjectId, etc.)
  if (err instanceof mongoose.Error.CastError) {
    return ResponseFormatter.error(
      res,
      'Invalid resource ID',
      400,
      'Invalid ID format'
    );
  }

  // Handle duplicate key errors (MongoDB)
  if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyPattern || {})[0] || 'field';
    return ResponseFormatter.error(
      res,
      `${field} already exists`,
      409,
      'Duplicate entry'
    );
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return ResponseFormatter.error(
      res,
      'Invalid token',
      401,
      'Authentication failed'
    );
  }

  if (err.name === 'TokenExpiredError') {
    return ResponseFormatter.error(
      res,
      'Token expired',
      401,
      'Authentication failed'
    );
  }

  // Default to 500 server error
  return ResponseFormatter.error(
    res,
    nodeEnv === 'production' ? 'Internal server error' : err.message,
    500,
    nodeEnv === 'development' ? err.stack : undefined
  );
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors and pass them to error handler
 * @param fn Async function to wrap
 * @returns Wrapped function
 */
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

