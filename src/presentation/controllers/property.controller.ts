import { injectable, inject } from 'inversify';
import type { Request, Response } from 'express';
import type { PropertyService } from '../../application/services/property.service.js';
import type { CreatePropertyDto, UpdatePropertyDto, PropertyQueryDto } from '../../application/dtos/index.js';
import { PropertyType, PropertyStatus } from '../../core/entities/index.js';
import type { ILogger } from '../../core/interfaces/index.js';
import type { ApiResponse } from '../middleware/error.middleware.js';
import { TYPES } from '../../infrastructure/di/types.js';

@injectable()
export class PropertyController {
  constructor(
    @inject(TYPES.PropertyService) private propertyService: PropertyService,
    @inject(TYPES.Logger) private logger: ILogger
  ) {}

  async getProperty(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    if (!id) {
      throw new Error('Property ID is required');
    }
    
    this.logger.info(`PropertyController.getProperty called with id: ${id}`);

    const property = await this.propertyService.getById(id);

    const response: ApiResponse = {
      success: true,
      data: property,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(property ? 200 : 404).json(response);
  }

  async getAllProperties(req: Request, res: Response): Promise<void> {
    this.logger.info('PropertyController.getAllProperties called');

    const properties = await this.propertyService.getAll();

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async createProperty(req: Request, res: Response): Promise<void> {
    this.logger.info('PropertyController.createProperty called');

    const createDto: CreatePropertyDto = req.body;
    const property = await this.propertyService.create(createDto);

    const response: ApiResponse = {
      success: true,
      data: property,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(201).json(response);
  }

  async updateProperty(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    if (!id) {
      throw new Error('Property ID is required');
    }
    
    this.logger.info(`PropertyController.updateProperty called with id: ${id}`);

    const updateDto: UpdatePropertyDto = req.body;
    const property = await this.propertyService.update(id, updateDto);

    const response: ApiResponse = {
      success: true,
      data: property,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async deleteProperty(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    
    
    if (!id) {
      throw new Error('Property ID is required');
    }
    
    this.logger.info(`PropertyController.deleteProperty called with id: ${id}`);

    const deleted = await this.propertyService.delete(id);

    const response: ApiResponse = {
      success: true,
      data: { deleted },
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async searchProperties(req: Request, res: Response): Promise<void> {
    this.logger.info('PropertyController.searchProperties called', { query: req.query });

    const query: PropertyQueryDto = {};
    
    if (req.query.type) query.type = req.query.type as PropertyType;
    if (req.query.status) query.status = req.query.status as PropertyStatus;
    if (req.query.minPrice) query.minPrice = Number(req.query.minPrice);
    if (req.query.maxPrice) query.maxPrice = Number(req.query.maxPrice);
    if (req.query.city) query.city = req.query.city as string;
    if (req.query.state) query.state = req.query.state as string;
    if (req.query.bedrooms) query.bedrooms = Number(req.query.bedrooms);
    if (req.query.bathrooms) query.bathrooms = Number(req.query.bathrooms);
    if (req.query.minSqft) query.minSqft = Number(req.query.minSqft);
    if (req.query.maxSqft) query.maxSqft = Number(req.query.maxSqft);

    const properties = await this.propertyService.searchProperties(query);

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getPropertiesByStatus(req: Request, res: Response): Promise<void> {
    const { status } = req.params;
    
    this.logger.info(`PropertyController.getPropertiesByStatus called with status: ${status}`);

    const properties = await this.propertyService.getPropertiesByStatus(status as PropertyStatus);

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getPropertiesByType(req: Request, res: Response): Promise<void> {
    const { type } = req.params;
    
    this.logger.info(`PropertyController.getPropertiesByType called with type: ${type}`);

    const properties = await this.propertyService.getPropertiesByType(type as PropertyType);

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getPropertiesByPriceRange(req: Request, res: Response): Promise<void> {
    const { minPrice, maxPrice } = req.query;
    
    this.logger.info('PropertyController.getPropertiesByPriceRange called', { minPrice, maxPrice });

    const properties = await this.propertyService.getPropertiesByPriceRange(
      Number(minPrice),
      Number(maxPrice)
    );

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }

  async getPropertiesByAgent(req: Request, res: Response): Promise<void> {
    const { agentId } = req.params;
    
    if (!agentId) {
      throw new Error('Agent ID is required');
    }
    
    this.logger.info(`PropertyController.getPropertiesByAgent called with agentId: ${agentId}`);

    const properties = await this.propertyService.getPropertiesByAgent(agentId);

    const response: ApiResponse = {
      success: true,
      data: properties,
      timestamp: new Date().toISOString(),
      path: req.path,
    };

    res.status(200).json(response);
  }
}