import { injectable, inject } from 'inversify';
import type { Request, Response } from 'express';
import type { AgentService } from '../../application/services/agent.service.js';
import type { CreateAgentDto, UpdateAgentDto } from '../../application/dtos/index.js';
import type { ILogger } from '../../core/interfaces/index.js';
import type { ApiResponse } from '../middleware/error.middleware.js';
import { TYPES } from '../../infrastructure/di/types.js';

@injectable()
export class AgentController {
  constructor(
    @inject(TYPES.AgentService) private agentService: AgentService,
    @inject(TYPES.Logger) private logger: ILogger
  ) {}

  async getAgent(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    if (!id) {
      throw new Error('Agent ID is required');
    }
    
    this.logger.info(`AgentController.getAgent called with id: ${id}`);

    const agent = await this.agentService.getById(id);

    const response: ApiResponse = {
      success: true,
      data: agent,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(agent ? 200 : 404).json(response);
  }

  async getAllAgents(req: Request, res: Response): Promise<void> {
    this.logger.info('AgentController.getAllAgents called');

    const agents = await this.agentService.getAll();

    const response: ApiResponse = {
      success: true,
      data: agents,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async createAgent(req: Request, res: Response): Promise<void> {
    this.logger.info('AgentController.createAgent called');

    const createDto: CreateAgentDto = req.body;
    const agent = await this.agentService.create(createDto);

    const response: ApiResponse = {
      success: true,
      data: agent,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(201).json(response);
  }

  async updateAgent(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    if (!id) {
      throw new Error('Agent ID is required');
    }
    
    this.logger.info(`AgentController.updateAgent called with id: ${id}`);

    const updateDto: UpdateAgentDto = req.body;
    const agent = await this.agentService.update(id, updateDto);

    const response: ApiResponse = {
      success: true,
      data: agent,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async deleteAgent(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    if (!id) {
      throw new Error('Agent ID is required');
    }
    
    this.logger.info(`AgentController.deleteAgent called with id: ${id}`);

    const deleted = await this.agentService.delete(id);

    const response: ApiResponse = {
      success: true,
      data: { deleted },
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getActiveAgents(req: Request, res: Response): Promise<void> {
    this.logger.info('AgentController.getActiveAgents called');

    const agents = await this.agentService.getActiveAgents();

    const response: ApiResponse = {
      success: true,
      data: agents,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getAgentByLicense(req: Request, res: Response): Promise<void> {
    const { licenseNumber } = req.params;
    
    if (!licenseNumber) {
      throw new Error('License number is required');
    }
    
    this.logger.info(`AgentController.getAgentByLicense called with license: ${licenseNumber}`);

    const agent = await this.agentService.getAgentByLicenseNumber(licenseNumber);

    const response: ApiResponse = {
      success: true,
      data: agent,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(agent ? 200 : 404).json(response);
  }
}