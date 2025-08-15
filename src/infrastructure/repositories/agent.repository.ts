import { injectable, inject } from 'inversify';
import type { IRepository, ILogger } from '../../core/interfaces/index.js';
import type { IAgent } from '../../core/entities/index.js';
import { TYPES } from '../di/types.js';
import { v4 as uuidv4 } from 'uuid';

@injectable()
export class AgentRepository implements IRepository<IAgent> {
  private agents: IAgent[] = [];

  constructor(
    @inject(TYPES.Logger) private logger: ILogger
  ) {
    this.initializeSampleData();
  }

  async findById(id: string): Promise<IAgent | null> {
    this.logger.debug(`AgentRepository.findById called with id: ${id}`);
    const agent = this.agents.find(a => a.id === id) || null;
    this.logger.debug(`AgentRepository.findById result:`, { found: !!agent });
    return agent;
  }

  async findAll(): Promise<IAgent[]> {
    this.logger.debug('AgentRepository.findAll called');
    this.logger.debug(`AgentRepository.findAll result: ${this.agents.length} agents`);
    return [...this.agents];
  }

  async create(agentData: Omit<IAgent, 'id'>): Promise<IAgent> {
    this.logger.debug('AgentRepository.create called', { agentData });
    
    const newAgent: IAgent = {
      ...agentData,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.agents.push(newAgent);
    this.logger.info(`Agent created with id: ${newAgent.id}`);
    return newAgent;
  }

  async update(id: string, updateData: Partial<IAgent>): Promise<IAgent | null> {
    this.logger.debug(`AgentRepository.update called with id: ${id}`, { updateData });
    
    const index = this.agents.findIndex(a => a.id === id);
    if (index === -1) {
      this.logger.warn(`Agent with id ${id} not found for update`);
      return null;
    }

    const currentAgent = this.agents[index]!; // We already checked that index is valid
    const updatedAgent: IAgent = {
      id: currentAgent.id,
      firstName: updateData.firstName ?? currentAgent.firstName,
      lastName: updateData.lastName ?? currentAgent.lastName,
      contact: updateData.contact ? { ...currentAgent.contact, ...updateData.contact } : currentAgent.contact,
      licenseNumber: updateData.licenseNumber ?? currentAgent.licenseNumber,
      agency: updateData.agency ?? currentAgent.agency,
      bio: updateData.bio ?? currentAgent.bio,
      profileImage: updateData.profileImage ?? currentAgent.profileImage,
      specializations: updateData.specializations ?? currentAgent.specializations,
      yearsExperience: updateData.yearsExperience ?? currentAgent.yearsExperience,
      isActive: updateData.isActive ?? currentAgent.isActive,
      createdAt: currentAgent.createdAt,
      updatedAt: new Date(),
    };
    this.agents[index] = updatedAgent;

    this.logger.info(`Agent updated with id: ${id}`);
    return this.agents[index];
  }

  async delete(id: string): Promise<boolean> {
    this.logger.debug(`AgentRepository.delete called with id: ${id}`);
    
    const index = this.agents.findIndex(a => a.id === id);
    if (index === -1) {
      this.logger.warn(`Agent with id ${id} not found for deletion`);
      return false;
    }

    this.agents.splice(index, 1);
    this.logger.info(`Agent deleted with id: ${id}`);
    return true;
  }

  async findByLicenseNumber(licenseNumber: string): Promise<IAgent | null> {
    this.logger.debug(`AgentRepository.findByLicenseNumber called with license: ${licenseNumber}`);
    const agent = this.agents.find(a => a.licenseNumber === licenseNumber) ?? null;
    this.logger.debug(`AgentRepository.findByLicenseNumber result:`, { found: !!agent });
    return agent;
  }

  async findActiveAgents(): Promise<IAgent[]> {
    this.logger.debug('AgentRepository.findActiveAgents called');
    const activeAgents = this.agents.filter(a => a.isActive);
    this.logger.debug(`AgentRepository.findActiveAgents result: ${activeAgents.length} active agents`);
    return activeAgents;
  }

  private initializeSampleData(): void {
    const sampleAgents: IAgent[] = [
      {
        id: "agent-1",
        firstName: "John",
        lastName: "Smith",
        contact: {
          email: "john.smith@realestate.com",
          phone: "+1-555-0123",
          website: "https://johnsmith.realestate.com"
        },
        licenseNumber: "RE123456",
        agency: "Prime Real Estate",
        bio: "Experienced real estate agent specializing in downtown properties with over 10 years in the business.",
        profileImage: "https://example.com/agents/john-smith.jpg",
        specializations: ["Residential", "Condos", "Investment Properties"],
        yearsExperience: 10,
        isActive: true,
        createdAt: new Date('2020-01-01'),
        updatedAt: new Date('2024-01-01')
      },
      {
        id: "agent-2",
        firstName: "Sarah",
        lastName: "Johnson",
        contact: {
          email: "sarah.johnson@realestate.com",
          phone: "+1-555-0456",
          website: "https://sarahjohnson.realestate.com"
        },
        licenseNumber: "RE789012",
        agency: "Family Homes Realty",
        bio: "Dedicated to helping families find their perfect home. Specializes in suburban properties and family neighborhoods.",
        profileImage: "https://example.com/agents/sarah-johnson.jpg",
        specializations: ["Family Homes", "Suburban", "First-time Buyers"],
        yearsExperience: 8,
        isActive: true,
        createdAt: new Date('2020-06-15'),
        updatedAt: new Date('2024-01-15')
      }
    ];

    this.agents = sampleAgents;
    this.logger.info(`Initialized AgentRepository with ${sampleAgents.length} sample agents`);
  }
}