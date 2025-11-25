import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ValidationError } from '../types/errors.types';
import { asyncHandler } from './error.handler';

/**
 * Request validation middleware factory
 * Creates middleware to validate request data using Zod schemas
 * 
 * @param schema Zod schema to validate against
 * @param source Request property to validate ('body', 'query', 'params')
 * @returns Express middleware function
 * 
 * @example
 * router.post('/users', validateRequest(createUserSchema, 'body'), createUser);
 */
export const validateRequest = (
  schema: ZodSchema,
  source: 'body' | 'query' | 'params' = 'body'
) => {
  return asyncHandler(
    async (req: Request, _res: Response, next: NextFunction) => {
      try {
        const dataToValidate = req[source];
        const validatedData = await schema.parseAsync(dataToValidate);
        
        // Replace original data with validated data
        req[source] = validatedData;
        
        next();
      } catch (error) {
        if (error instanceof ZodError) {
          const errorMessages = error.errors.map((err) => {
            const path = err.path.join('.');
            return `${path}: ${err.message}`;
          });
          
          throw new ValidationError(errorMessages.join(', '));
        }
        throw error;
      }
    }
  );
};

/**
 * Validate multiple request sources at once
 * Useful when you need to validate body, query, and params together
 * 
 * @param schemas Object with schema for each source
 * @returns Express middleware function
 */
export const validateMultiple = (schemas: {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}) => {
  return asyncHandler(
    async (req: Request, _res: Response, next: NextFunction) => {
      try {
        if (schemas.body) {
          req.body = await schemas.body.parseAsync(req.body);
        }
        
        if (schemas.query) {
          req.query = await schemas.query.parseAsync(req.query);
        }
        
        if (schemas.params) {
          req.params = await schemas.params.parseAsync(req.params);
        }
        
        next();
      } catch (error) {
        if (error instanceof ZodError) {
          const errorMessages = error.errors.map((err) => {
            const path = err.path.join('.');
            return `${path}: ${err.message}`;
          });
          
          throw new ValidationError(errorMessages.join(', '));
        }
        throw error;
      }
    }
  );
};

