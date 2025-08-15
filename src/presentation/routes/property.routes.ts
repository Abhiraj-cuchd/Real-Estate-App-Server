import { Router } from 'express';
import { container } from '../../infrastructure/di/container.js';
import { PropertyController } from '../controllers/property.controller.js';
import { asyncHandler, validateRequestBody } from '../middleware/index.js';

const router = Router();
const propertyController = container.get(PropertyController);

// GET /api/properties - Get all properties
router.get('/', asyncHandler(propertyController.getAllProperties.bind(propertyController)));

// GET /api/properties/search - Search properties with query parameters
router.get('/search', asyncHandler(propertyController.searchProperties.bind(propertyController)));

// GET /api/properties/status/:status - Get properties by status
router.get('/status/:status', asyncHandler(propertyController.getPropertiesByStatus.bind(propertyController)));

// GET /api/properties/type/:type - Get properties by type
router.get('/type/:type', asyncHandler(propertyController.getPropertiesByType.bind(propertyController)));

// GET /api/properties/price-range - Get properties by price range
router.get('/price-range', 
  asyncHandler(propertyController.getPropertiesByPriceRange.bind(propertyController))
);

// GET /api/properties/agent/:agentId - Get properties by agent
router.get('/agent/:agentId', 
  asyncHandler(propertyController.getPropertiesByAgent.bind(propertyController))
);

// GET /api/properties/:id - Get property by ID
router.get('/:id', 
  asyncHandler(propertyController.getProperty.bind(propertyController))
);

// POST /api/properties - Create new property
router.post('/', 
  validateRequestBody([
    'title', 
    'description', 
    'price', 
    'type', 
    'status', 
    'address', 
    'features', 
    'agentId'
  ]),
  asyncHandler(propertyController.createProperty.bind(propertyController))
);

// PUT /api/properties/:id - Update property
router.put('/:id', 
  asyncHandler(propertyController.updateProperty.bind(propertyController))
);

// DELETE /api/properties/:id - Delete property
router.delete('/:id', 
  asyncHandler(propertyController.deleteProperty.bind(propertyController))
);

export { router as propertyRoutes };