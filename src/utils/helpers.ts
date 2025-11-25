import bcrypt from 'bcryptjs';

/**
 * Utility helper functions
 * Contains reusable helper functions used across the application
 */

/**
 * Hash a password using bcrypt
 * @param password Plain text password
 * @param saltRounds Number of salt rounds (default: 10)
 * @returns Promise<string> Hashed password
 */
export const hashPassword = async (
  password: string,
  saltRounds: number = 10
): Promise<string> => {
  return bcrypt.hash(password, saltRounds);
};

/**
 * Compare a plain text password with a hashed password
 * @param password Plain text password
 * @param hashedPassword Hashed password to compare against
 * @returns Promise<boolean> True if passwords match
 */
export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

/**
 * Generate pagination parameters from query string
 * @param page Page number (default: 1)
 * @param limit Items per page (default: 10)
 * @returns Object with page, limit, and skip values
 */
export const getPaginationParams = (
  page?: string | number,
  limit?: string | number
): { page: number; limit: number; skip: number } => {
  const pageNum = page ? parseInt(String(page), 10) : 1;
  const limitNum = limit ? parseInt(String(limit), 10) : 10;

  return {
    page: pageNum > 0 ? pageNum : 1,
    limit: limitNum > 0 && limitNum <= 100 ? limitNum : 10,
    skip: (pageNum > 0 ? pageNum - 1 : 0) * (limitNum > 0 ? limitNum : 10),
  };
};

/**
 * Calculate total pages for pagination
 * @param total Total number of items
 * @param limit Items per page
 * @returns Total number of pages
 */
export const getTotalPages = (total: number, limit: number): number => {
  return Math.ceil(total / limit);
};

/**
 * Remove sensitive fields from an object
 * @param obj Object to sanitize
 * @param fieldsToRemove Array of field names to remove
 * @returns New object without sensitive fields
 */
export const removeSensitiveFields = <T extends Record<string, any>>(
  obj: T,
  fieldsToRemove: string[] = ['password']
): Omit<T, keyof T> => {
  const sanitized = { ...obj };
  fieldsToRemove.forEach((field) => {
    delete sanitized[field];
  });
  return sanitized;
};

/**
 * Generate a random string
 * @param length Length of the random string
 * @returns Random string
 */
export const generateRandomString = (length: number = 32): string => {
  const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

