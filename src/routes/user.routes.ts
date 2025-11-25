import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { validateRequest, validateMultiple } from '../middlewares/validation.middleware';
import {
  createUserBodySchema,
  updateUserBodySchema,
  userIdParamsSchema,
  getAllUsersQuerySchema,
  loginBodySchema,
} from '../validations/user.validation';

/**
 * User routes
 * Defines all HTTP endpoints for User resource
 * Applies authentication, authorization, and validation middlewares
 */
const router = Router();

/**
 * @route   POST /api/users
 * @desc    Create a new user
 * @access  Public (or Admin only in production)
 */
router.post(
  '/',
  validateRequest(createUserBodySchema, 'body'),
  userController.createUser
);

/**
 * @route   POST /api/users/login
 * @desc    User login
 * @access  Public
 */
router.post(
  '/login',
  validateRequest(loginBodySchema, 'body'),
  userController.login
);

/**
 * @route   GET /api/users/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/me', authenticate, userController.getCurrentUser);

/**
 * @route   GET /api/users
 * @desc    Get all users with pagination
 * @access  Private (Admin only)
 */
router.get(
  '/',
  authenticate,
  authorize(['admin']),
  validateRequest(getAllUsersQuerySchema, 'query'),
  userController.getAllUsers
);

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get(
  '/:id',
  authenticate,
  validateMultiple({
    params: userIdParamsSchema,
  }),
  userController.getUserById
);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user
 * @access  Private (Admin or own profile)
 */
router.put(
  '/:id',
  authenticate,
  validateMultiple({
    body: updateUserBodySchema,
    params: userIdParamsSchema,
  }),
  userController.updateUser
);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user
 * @access  Private (Admin only)
 */
router.delete(
  '/:id',
  authenticate,
  authorize(['admin']),
  validateMultiple({
    params: userIdParamsSchema,
  }),
  userController.deleteUser
);

export default router;

