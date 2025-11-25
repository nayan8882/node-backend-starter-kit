import { z } from 'zod';

/**
 * User validation schemas using Zod
 * Provides type-safe validation for request data
 */

/**
 * Create user validation schema (body only)
 */
export const createUserBodySchema = z.object({
  email: z
    .string({
      required_error: 'Email is required',
    })
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  password: z
    .string({
      required_error: 'Password is required',
    })
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password cannot exceed 100 characters'),
  firstName: z
    .string({
      required_error: 'First name is required',
    })
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: z
    .string({
      required_error: 'Last name is required',
    })
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  role: z.enum(['user', 'admin']).optional().default('user'),
});

/**
 * Create user validation schema (full request)
 */
export const createUserSchema = z.object({
  body: createUserBodySchema,
});

/**
 * Update user validation schema (body only)
 */
export const updateUserBodySchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50, 'First name cannot exceed 50 characters')
    .trim()
    .optional(),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim()
    .optional(),
  role: z.enum(['user', 'admin']).optional(),
  isActive: z.boolean().optional(),
});

/**
 * User ID params schema
 */
export const userIdParamsSchema = z.object({
  id: z.string().min(1, 'User ID is required'),
});

/**
 * Update user validation schema (full request)
 */
export const updateUserSchema = z.object({
  body: updateUserBodySchema,
  params: userIdParamsSchema,
});

/**
 * Get user by ID validation schema
 */
export const getUserByIdSchema = z.object({
  params: userIdParamsSchema,
});

/**
 * Delete user validation schema
 */
export const deleteUserSchema = z.object({
  params: userIdParamsSchema,
});

/**
 * Get all users query validation schema (query only)
 */
export const getAllUsersQuerySchema = z.object({
  page: z
    .string()
    .regex(/^\d+$/, 'Page must be a number')
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : undefined)),
  limit: z
    .string()
    .regex(/^\d+$/, 'Limit must be a number')
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : undefined)),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).optional(),
});

/**
 * Get all users validation schema (full request)
 */
export const getAllUsersSchema = z.object({
  query: getAllUsersQuerySchema,
});

/**
 * Login validation schema (body only)
 */
export const loginBodySchema = z.object({
  email: z
    .string({
      required_error: 'Email is required',
    })
    .email('Please provide a valid email address')
    .toLowerCase()
    .trim(),
  password: z.string({
    required_error: 'Password is required',
  }),
});

/**
 * Login validation schema (full request)
 */
export const loginSchema = z.object({
  body: loginBodySchema,
});

// Export TypeScript types inferred from schemas
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

