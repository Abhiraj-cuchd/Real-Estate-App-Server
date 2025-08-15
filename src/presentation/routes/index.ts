import { Router } from 'express';
import { propertyRoutes } from './property.routes.js';
import { agentRoutes } from './agent.routes.js';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Real Estate API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API routes
router.use('/properties', propertyRoutes);
router.use('/agents', agentRoutes);

export { router as apiRoutes };