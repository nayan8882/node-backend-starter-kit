import { Response } from 'express';
import { AuthenticatedRequest } from '../types/common.types';
import { userService } from '../services/user.service';
import { ResponseFormatter } from '../utils/response.formatter';
import { asyncHandler } from '../middlewares/error.handler';

/**
 * User controller
 * Handles HTTP requests and responses for User endpoints
 * Delegates business logic to service layer
 * Follows Controller pattern for request/response handling
 */
export class UserController {
  /**
   * Create a new user
   * POST /api/users
   */
  createUser = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const result = await userService.createUser(req.body);
      return ResponseFormatter.success(res, result.data, result.message, 201);
    }
  );

  /**
   * Get user by ID
   * GET /api/users/:id
   */
  getUserById = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const { id } = req.params;
      const result = await userService.getUserById(id);
      return ResponseFormatter.success(res, result.data, result.message);
    }
  );

  /**
   * Get all users with pagination
   * GET /api/users
   */
  getAllUsers = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const { page, limit, sort, order } = req.query;
      
      const result = await userService.getAllUsers({
        page: page ? parseInt(String(page), 10) : undefined,
        limit: limit ? parseInt(String(limit), 10) : undefined,
        sort: sort ? String(sort) : undefined,
        order: order as 'asc' | 'desc' | undefined,
      });

      if (result.data) {
        return ResponseFormatter.paginated(
          res,
          result.data.items,
          result.data.pagination,
          result.message
        );
      }

      return ResponseFormatter.success(res, result.data, result.message);
    }
  );

  /**
   * Update user
   * PUT /api/users/:id
   */
  updateUser = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const { id } = req.params;
      const result = await userService.updateUser(id, req.body);
      return ResponseFormatter.success(res, result.data, result.message);
    }
  );

  /**
   * Delete user
   * DELETE /api/users/:id
   */
  deleteUser = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const { id } = req.params;
      await userService.deleteUser(id);
      return ResponseFormatter.success(res, undefined, 'User deleted successfully');
    }
  );

  /**
   * User login
   * POST /api/users/login
   */
  login = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      const { email, password } = req.body;
      const result = await userService.login(email, password);
      return ResponseFormatter.success(res, result.data, result.message);
    }
  );

  /**
   * Get current user profile
   * GET /api/users/me
   */
  getCurrentUser = asyncHandler(
    async (req: AuthenticatedRequest, res: Response) => {
      if (!req.user) {
        return ResponseFormatter.error(res, 'User not authenticated', 401);
      }

      const result = await userService.getUserById(req.user.id);
      return ResponseFormatter.success(res, result.data, result.message);
    }
  );
}

// Export singleton instance
export const userController = new UserController();

