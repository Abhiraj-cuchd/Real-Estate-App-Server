import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { appConfig } from './config/app.config.js';
import { logger } from './infrastructure/logging/index.js';
import { apiRoutes } from './presentation/routes/index.js';
import { errorHandler, requestLogger, sanitizeInput } from './presentation/middleware/index.js';

export class App {
  public app: express.Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
    }));

    // CORS middleware
    this.app.use(cors(appConfig.cors));

    // Request parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Input sanitization
    this.app.use(sanitizeInput);

    // Logging middleware
    if (appConfig.nodeEnv === 'development') {
      this.app.use(morgan('dev'));
    }
    this.app.use(requestLogger);

    logger.info('Middlewares initialized successfully');
  }

  private initializeRoutes(): void {
    // API routes
    this.app.use(appConfig.api.prefix, apiRoutes);

    // Root endpoint
    this.app.get('/', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'Welcome to Real Estate API',
        version: '1.0.0',
        docs: `${req.protocol}://${req.get('host')}${appConfig.api.prefix}/health`,
        timestamp: new Date().toISOString(),
      });
    });

    // 404 handler for undefined routes
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        error: {
          message: `Route ${req.originalUrl} not found`,
          code: 'NOT_FOUND',
        },
        timestamp: new Date().toISOString(),
        path: req.originalUrl,
      });
    });

    logger.info('Routes initialized successfully');
  }

  private initializeErrorHandling(): void {
    // Global error handler (must be last)
    this.app.use(errorHandler);
    
    logger.info('Error handling initialized successfully');
  }

  public listen(): void {
    const port = appConfig.port;
    
    this.app.listen(port, () => {
      logger.info(`🚀 Real Estate API Server started successfully`);
      logger.info(`📡 Server running on port ${port}`);
      logger.info(`🌍 Environment: ${appConfig.nodeEnv}`);
      logger.info(`📋 API Documentation: http://localhost:${port}${appConfig.api.prefix}/health`);
      logger.info(`🏠 Root endpoint: http://localhost:${port}/`);
      
      if (appConfig.nodeEnv === 'development') {
        logger.info('🔧 Development mode - Additional logging enabled');
      }
    });

    // Graceful shutdown handling
    process.on('SIGTERM', this.gracefulShutdown);
    process.on('SIGINT', this.gracefulShutdown);
  }

  private gracefulShutdown = (signal: string): void => {
    logger.info(`Received ${signal}. Starting graceful shutdown...`);
    
    // Close server
    process.exit(0);
  };
}

export default App;