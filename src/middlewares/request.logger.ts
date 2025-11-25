import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import { logger } from '../utils/logger';
import { nodeEnv } from '../config/env.config';

/**
 * Custom morgan token for request ID
 * Useful for tracking requests across logs
 */
morgan.token('request-id', (req: Request) => {
  return (req as any).id || 'unknown';
});

/**
 * Custom morgan format for development
 */
const devFormat = ':method :url :status :response-time ms - :res[content-length]';

/**
 * Custom morgan format for production
 */
const prodFormat = ':remote-addr :method :url :status :response-time ms :res[content-length] :request-id';

/**
 * Request logging middleware
 * Uses morgan for HTTP request logging
 * Logs requests in different formats based on environment
 */
export const requestLogger = morgan(
  nodeEnv === 'production' ? prodFormat : devFormat,
  {
    stream: {
      write: (message: string) => {
        logger.info(message.trim());
      },
    },
    skip: (req: Request) => {
      // Skip logging for health check endpoints
      return req.path === '/health';
    },
  }
);

/**
 * Request ID middleware
 * Generates unique request ID for each request
 * Useful for request tracing and debugging
 */
export const requestIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Generate or use existing request ID
  (req as any).id = req.headers['x-request-id'] || generateRequestId();
  
  // Add request ID to response headers
  res.setHeader('X-Request-ID', (req as any).id);
  
  next();
};

/**
 * Generate unique request ID
 * @returns Request ID string
 */
const generateRequestId = (): string => {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

