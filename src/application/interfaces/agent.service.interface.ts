import { IAgent } from '../../core/entities/index.js';
import { CreateAgentDto, UpdateAgentDto } from '../dtos/index.js';

export interface IAgentService {
  getById(id: string): Promise<IAgent | null>;
  getAll(): Promise<IAgent[]>;
  create(dto: CreateAgentDto): Promise<IAgent>;
  update(id: string, dto: UpdateAgentDto): Promise<IAgent | null>;
  delete(id: string): Promise<boolean>;
  getActiveAgents(): Promise<IAgent[]>;
  getAgentByLicenseNumber(licenseNumber: string): Promise<IAgent | null>;
}