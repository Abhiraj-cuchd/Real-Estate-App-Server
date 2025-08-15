import { Request, Response, NextFunction } from 'express';
import { logger } from '../../infrastructure/logging/index.js';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const { method, url, ip } = req;
  
  // Log incoming request
  logger.http(`Incoming ${method} ${url}`, {
    method,
    url,
    ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString(),
  });

  // Log response when it finishes
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;
    
    const logLevel = statusCode >= 400 ? 'warn' : 'http';
    
    logger[logLevel](`${method} ${url} ${statusCode} - ${duration}ms`, {
      method,
      url,
      statusCode,
      duration,
      ip,
      timestamp: new Date().toISOString(),
    });
  });

  next();
};