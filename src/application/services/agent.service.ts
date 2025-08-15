import { injectable, inject } from 'inversify';
import type { IAgent } from '../../core/entities/index.js';
import type { ILogger } from '../../core/interfaces/index.js';
import { NotFoundError, ValidationError, ConflictError } from '../../core/errors/index.js';
import type { AgentRepository } from '../../infrastructure/repositories/agent.repository.js';
import type { CreateAgentDto, UpdateAgentDto } from '../dtos/index.js';
import type { IAgentService } from '../interfaces/agent.service.interface.js';
import { TYPES } from '../../infrastructure/di/types.js';

@injectable()
export class AgentService implements IAgentService {
  constructor(
    @inject(TYPES.AgentRepository) private agentRepository: AgentRepository,
    @inject(TYPES.Logger) private logger: ILogger
  ) {}

  async getById(id: string): Promise<IAgent | null> {
    this.logger.info(`AgentService.getById called with id: ${id}`);
    
    if (!id || id.trim() === '') {
      throw new ValidationError('Agent ID is required');
    }

    const agent = await this.agentRepository.findById(id);
    
    if (!agent) {
      this.logger.warn(`Agent with id ${id} not found`);
    }

    return agent;
  }

  async getAll(): Promise<IAgent[]> {
    this.logger.info('AgentService.getAll called');
    return await this.agentRepository.findAll();
  }

  async create(dto: CreateAgentDto): Promise<IAgent> {
    this.logger.info('AgentService.create called', { 
      name: `${dto.firstName} ${dto.lastName}`,
      email: dto.contact.email 
    });

    // Validate required fields
    this.validateCreateAgentDto(dto);

    // Check if license number already exists
    const existingAgent = await this.agentRepository.findByLicenseNumber(dto.licenseNumber);
    if (existingAgent) {
      throw new ConflictError(`Agent with license number ${dto.licenseNumber} already exists`);
    }

    const agentData: Omit<IAgent, 'id'> = {
      ...dto,
      isActive: true, // New agents are active by default
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const createdAgent = await this.agentRepository.create(agentData);
    this.logger.info(`Agent created successfully with id: ${createdAgent.id}`);
    
    return createdAgent;
  }

  async update(id: string, dto: UpdateAgentDto): Promise<IAgent | null> {
    this.logger.info(`AgentService.update called with id: ${id}`);

    if (!id || id.trim() === '') {
      throw new ValidationError('Agent ID is required');
    }

    // Check if agent exists
    const existingAgent = await this.agentRepository.findById(id);
    if (!existingAgent) {
      throw new NotFoundError('Agent');
    }

    // If license number is being updated, check for conflicts
    if (dto.licenseNumber && dto.licenseNumber !== existingAgent.licenseNumber) {
      const agentWithLicense = await this.agentRepository.findByLicenseNumber(dto.licenseNumber);
      if (agentWithLicense && agentWithLicense.id !== id) {
        throw new ConflictError(`Agent with license number ${dto.licenseNumber} already exists`);
      }
    }

    // Merge update data with proper typing
    const updateData: Partial<IAgent> = {
      ...dto,
      contact: dto.contact ? { ...existingAgent.contact, ...dto.contact } : undefined,
    };
    
    const updatedAgent = await this.agentRepository.update(id, updateData);
    this.logger.info(`Agent updated successfully with id: ${id}`);
    
    return updatedAgent;
  }

  async delete(id: string): Promise<boolean> {
    this.logger.info(`AgentService.delete called with id: ${id}`);

    if (!id || id.trim() === '') {
      throw new ValidationError('Agent ID is required');
    }

    // Check if agent exists
    const existingAgent = await this.agentRepository.findById(id);
    if (!existingAgent) {
      throw new NotFoundError('Agent');
    }

    const deleted = await this.agentRepository.delete(id);
    
    if (deleted) {
      this.logger.info(`Agent deleted successfully with id: ${id}`);
    }

    return deleted;
  }

  async getActiveAgents(): Promise<IAgent[]> {
    this.logger.info('AgentService.getActiveAgents called');
    return await this.agentRepository.findActiveAgents();
  }

  async getAgentByLicenseNumber(licenseNumber: string): Promise<IAgent | null> {
    this.logger.info(`AgentService.getAgentByLicenseNumber called with license: ${licenseNumber}`);
    
    if (!licenseNumber || licenseNumber.trim() === '') {
      throw new ValidationError('License number is required');
    }

    return await this.agentRepository.findByLicenseNumber(licenseNumber);
  }

  private validateCreateAgentDto(dto: CreateAgentDto): void {
    if (!dto.firstName || dto.firstName.trim() === '') {
      throw new ValidationError('First name is required');
    }
    if (!dto.lastName || dto.lastName.trim() === '') {
      throw new ValidationError('Last name is required');
    }
    if (!dto.contact) {
      throw new ValidationError('Contact information is required');
    }
    if (!dto.contact.email || dto.contact.email.trim() === '') {
      throw new ValidationError('Email is required');
    }
    if (!this.isValidEmail(dto.contact.email)) {
      throw new ValidationError('Valid email format is required');
    }
    if (!dto.contact.phone || dto.contact.phone.trim() === '') {
      throw new ValidationError('Phone number is required');
    }
    if (!dto.licenseNumber || dto.licenseNumber.trim() === '') {
      throw new ValidationError('License number is required');
    }
    if (!dto.specializations || dto.specializations.length === 0) {
      throw new ValidationError('At least one specialization is required');
    }
    if (dto.yearsExperience < 0) {
      throw new ValidationError('Years of experience cannot be negative');
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}