import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../../core/errors/index.js';

export const validateRequestBody = (requiredFields: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const missingFields: string[] = [];
    
    for (const field of requiredFields) {
      if (!req.body || req.body[field] === undefined || req.body[field] === null) {
        missingFields.push(field);
      }
    }

    if (missingFields.length > 0) {
      throw new ValidationError(`Missing required fields: ${missingFields.join(', ')}`);
    }

    next();
  };
};

export const validateUUID = (paramName: string = 'id') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const value = req.params[paramName];
    
    if (!value) {
      throw new ValidationError(`${paramName} parameter is required`);
    }

    // Simple UUID validation (you could use a more robust library)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    
    if (!uuidRegex.test(value)) {
      throw new ValidationError(`Invalid ${paramName} format`);
    }

    next();
  };
};

export const validateEmail = (fieldName: string = 'email') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const email = req.body[fieldName];
    
    if (!email) {
      throw new ValidationError(`${fieldName} is required`);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      throw new ValidationError(`Invalid ${fieldName} format`);
    }

    next();
  };
};

export const validatePositiveNumber = (fieldName: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const value = req.body[fieldName];
    
    if (value !== undefined && value !== null) {
      const numValue = Number(value);
      
      if (isNaN(numValue) || numValue <= 0) {
        throw new ValidationError(`${fieldName} must be a positive number`);
      }
      
      // Convert to number in the request body
      req.body[fieldName] = numValue;
    }

    next();
  };
};

export const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
  if (req.body) {
    // Remove any potentially dangerous characters or scripts
    const sanitizeString = (str: string): string => {
      if (typeof str !== 'string') return str;
      
      return str
        .trim()
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
        .replace(/javascript:/gi, '') // Remove javascript: protocol
        .replace(/on\w+\s*=/gi, ''); // Remove event handlers
    };

    const sanitizeObject = (obj: any): any => {
      if (typeof obj === 'string') {
        return sanitizeString(obj);
      } else if (Array.isArray(obj)) {
        return obj.map(sanitizeObject);
      } else if (obj && typeof obj === 'object') {
        const sanitized: any = {};
        for (const key in obj) {
          sanitized[key] = sanitizeObject(obj[key]);
        }
        return sanitized;
      }
      return obj;
    };

    req.body = sanitizeObject(req.body);
  }

  next();
};