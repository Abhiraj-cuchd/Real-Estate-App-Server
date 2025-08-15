import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const appConfig = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // API Configuration
  api: {
    prefix: '/api',
    version: 'v1',
    rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
    rateLimitMax: 100, // limit each IP to 100 requests per windowMs
  },

  // Database Configuration (for future use)
  database: {
    url: process.env.DATABASE_URL || 'postgresql://localhost:5432/realestate',
    pool: {
      min: 2,
      max: 10,
    },
  },

  // AWS S3 Configuration (for future use)
  aws: {
    region: process.env.AWS_REGION || 'us-east-1',
    s3: {
      bucket: process.env.S3_BUCKET_NAME || 'realestate-images',
    },
  },

  // JWT Configuration (for future authentication)
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },
} as const;