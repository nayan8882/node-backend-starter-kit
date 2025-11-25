import { Response } from 'express';

/**
 * Standard API response interface
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

/**
 * Response formatter utility
 * Provides consistent API response structure across the application
 */
export class ResponseFormatter {
  /**
   * Send success response
   * @param res Express response object
   * @param data Response data
   * @param message Success message
   * @param statusCode HTTP status code (default: 200)
   */
  public static success<T>(
    res: Response,
    data: T,
    message: string = 'Success',
    statusCode: number = 200
  ): Response {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    };

    return res.status(statusCode).json(response);
  }

  /**
   * Send error response
   * @param res Express response object
   * @param message Error message
   * @param statusCode HTTP status code (default: 500)
   * @param error Error details (optional)
   */
  public static error(
    res: Response,
    message: string = 'Internal Server Error',
    statusCode: number = 500,
    error?: string
  ): Response {
    const response: ApiResponse = {
      success: false,
      message,
      error: error || message,
      timestamp: new Date().toISOString(),
    };

    return res.status(statusCode).json(response);
  }

  /**
   * Send paginated response
   * @param res Express response object
   * @param data Array of items
   * @param pagination Pagination metadata
   * @param message Success message
   * @param statusCode HTTP status code (default: 200)
   */
  public static paginated<T>(
    res: Response,
    data: T[],
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    },
    message: string = 'Success',
    statusCode: number = 200
  ): Response {
    const response: ApiResponse<{
      items: T[];
      pagination: typeof pagination;
    }> = {
      success: true,
      message,
      data: {
        items: data,
        pagination,
      },
      timestamp: new Date().toISOString(),
    };

    return res.status(statusCode).json(response);
  }
}

