import { Router } from 'express';
import { container } from '../../infrastructure/di/container.js';
import { AgentController } from '../controllers/agent.controller.js';
import { asyncHandler, validateRequestBody } from '../middleware/index.js';

const router = Router();
const agentController = container.get(AgentController);

// GET /api/agents - Get all agents
router.get('/', asyncHandler(agentController.getAllAgents.bind(agentController)));

// GET /api/agents/active - Get active agents
router.get('/active', asyncHandler(agentController.getActiveAgents.bind(agentController)));

// GET /api/agents/license/:licenseNumber - Get agent by license number
router.get('/license/:licenseNumber', asyncHandler(agentController.getAgentByLicense.bind(agentController)));

// GET /api/agents/:id - Get agent by ID
router.get('/:id', 
  asyncHandler(agentController.getAgent.bind(agentController))
);

// POST /api/agents - Create new agent
router.post('/', 
  validateRequestBody([
    'firstName', 
    'lastName', 
    'contact', 
    'licenseNumber', 
    'specializations', 
    'yearsExperience'
  ]),
  asyncHandler(agentController.createAgent.bind(agentController))
);

// PUT /api/agents/:id - Update agent
router.put('/:id', 
  asyncHandler(agentController.updateAgent.bind(agentController))
);

// DELETE /api/agents/:id - Delete agent
router.delete('/:id', 
  asyncHandler(agentController.deleteAgent.bind(agentController))
);

export { router as agentRoutes };