import { Router } from 'express';
import userRoutes from './user.routes';

/**
 * Main routes index
 * Combines all route modules into a single router
 */
const router = Router();

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/users', userRoutes);

// 404 handler for undefined routes
router.use('*', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    timestamp: new Date().toISOString(),
  });
});

export default router;

