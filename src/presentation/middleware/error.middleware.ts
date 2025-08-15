import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../core/errors/index.js';
import { logger } from '../../infrastructure/logging/index.js';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
  timestamp: string;
  path: string;
}

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const timestamp = new Date().toISOString();
  const path = req.path;

  // Log error details
  logger.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    path,
    method: req.method,
    body: req.body,
    query: req.query,
    params: req.params,
  });

  // Handle operational errors
  if (error instanceof AppError && error.isOperational) {
    const response: ApiResponse = {
      success: false,
      error: {
        message: error.message,
        code: error.constructor.name,
      },
      timestamp,
      path,
    };

    res.status(error.statusCode).json(response);
    return;
  }

  // Handle validation errors (like from express-validator)
  if (error.name === 'ValidationError') {
    const response: ApiResponse = {
      success: false,
      error: {
        message: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: error.message,
      },
      timestamp,
      path,
    };

    res.status(400).json(response);
    return;
  }

  // Handle unexpected errors
  const response: ApiResponse = {
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : error.message,
      code: 'INTERNAL_SERVER_ERROR',
    },
    timestamp,
    path,
  };

  res.status(500).json(response);
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};