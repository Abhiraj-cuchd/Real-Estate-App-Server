import { Container } from 'inversify';
import { TYPES } from './types.js';

// Core
import type { ILogger } from '../../core/interfaces/index.js';

// Infrastructure
import { logger } from '../logging/index.js';
import { PropertyRepository } from '../repositories/property.repository.js';
import { AgentRepository } from '../repositories/agent.repository.js';

// Application
import { PropertyService } from '../../application/services/property.service.js';
import { AgentService } from '../../application/services/agent.service.js';

// Controllers
import { PropertyController } from '../../presentation/controllers/property.controller.js';
import { AgentController } from '../../presentation/controllers/agent.controller.js';

const container = new Container();

// Infrastructure bindings
container.bind<ILogger>(TYPES.Logger).toConstantValue(logger);

// Repository bindings
container.bind(TYPES.PropertyRepository).to(PropertyRepository);
container.bind(TYPES.AgentRepository).to(AgentRepository);

// Service bindings
container.bind(TYPES.PropertyService).to(PropertyService);
container.bind(TYPES.AgentService).to(AgentService);

// Controller bindings
container.bind(PropertyController).toSelf();
container.bind(AgentController).toSelf();

export { container };