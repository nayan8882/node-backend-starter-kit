import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { corsOrigin, rateLimitWindowMs, rateLimitMaxRequests } from './config/env.config';
import { requestLogger, requestIdMiddleware } from './middlewares/request.logger';
import { errorHandler } from './middlewares/error.handler';
import routes from './routes/index.routes';

/**
 * Express application factory
 * Configures and returns Express app with all middlewares
 * Follows best practices for production-ready Express apps
 */
export const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet()); // Sets various HTTP headers for security

  // CORS configuration
  app.use(
    cors({
      origin: corsOrigin === '*' ? true : corsOrigin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  // Compression middleware (gzip)
  app.use(compression());

  // Request ID middleware (for request tracing)
  app.use(requestIdMiddleware);

  // Request logging middleware
  app.use(requestLogger);

  // Body parsing middleware
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Rate limiting middleware
  const limiter = rateLimit({
    windowMs: rateLimitWindowMs, // 15 minutes default
    max: rateLimitMaxRequests, // Limit each IP to 100 requests per windowMs
    message: {
      success: false,
      message: 'Too many requests from this IP, please try again later.',
      timestamp: new Date().toISOString(),
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  });

  app.use('/api', limiter);

  // API routes
  app.use('/api', routes);

  // Root endpoint
  app.get('/', (_req, res) => {
    res.json({
      success: true,
      message: 'Welcome to Backend Starter Kit API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Global error handler (must be last)
  app.use(errorHandler);

  return app;
};

