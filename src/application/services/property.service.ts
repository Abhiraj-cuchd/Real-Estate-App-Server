import { injectable, inject } from 'inversify';
import type { IProperty } from '../../core/entities/index.js';
import { PropertyType, PropertyStatus } from '../../core/entities/index.js';
import type { ILogger } from '../../core/interfaces/index.js';
import { NotFoundError, ValidationError } from '../../core/errors/index.js';
import type { PropertyRepository } from '../../infrastructure/repositories/property.repository.js';
import type { AgentRepository } from '../../infrastructure/repositories/agent.repository.js';
import type { CreatePropertyDto, UpdatePropertyDto, PropertyQueryDto } from '../dtos/index.js';
import type { IPropertyService } from '../interfaces/property.service.interface.js';
import { TYPES } from '../../infrastructure/di/types.js';

@injectable()
export class PropertyService implements IPropertyService {
  constructor(
    @inject(TYPES.PropertyRepository) private propertyRepository: PropertyRepository,
    @inject(TYPES.AgentRepository) private agentRepository: AgentRepository,
    @inject(TYPES.Logger) private logger: ILogger
  ) {}

  async getById(id: string): Promise<IProperty | null> {
    this.logger.info(`PropertyService.getById called with id: ${id}`);
    
    if (!id || id.trim() === '') {
      throw new ValidationError('Property ID is required');
    }

    const property = await this.propertyRepository.findById(id);
    
    if (!property) {
      this.logger.warn(`Property with id ${id} not found`);
    }

    return property;
  }

  async getAll(): Promise<IProperty[]> {
    this.logger.info('PropertyService.getAll called');
    return await this.propertyRepository.findAll();
  }

  async create(dto: CreatePropertyDto): Promise<IProperty> {
    this.logger.info('PropertyService.create called', { title: dto.title });

    // Validate required fields
    this.validateCreatePropertyDto(dto);

    // Verify agent exists
    const agent = await this.agentRepository.findById(dto.agentId);
    if (!agent) {
      throw new ValidationError(`Agent with id ${dto.agentId} not found`);
    }

    if (!agent.isActive) {
      throw new ValidationError(`Agent with id ${dto.agentId} is not active`);
    }

    const propertyData: Omit<IProperty, 'id'> = {
      ...dto,
      images: dto.images || [],
      listingDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const createdProperty = await this.propertyRepository.create(propertyData);
    this.logger.info(`Property created successfully with id: ${createdProperty.id}`);
    
    return createdProperty;
  }

  async update(id: string, dto: UpdatePropertyDto): Promise<IProperty | null> {
    this.logger.info(`PropertyService.update called with id: ${id}`);

    if (!id || id.trim() === '') {
      throw new ValidationError('Property ID is required');
    }

    // Check if property exists
    const existingProperty = await this.propertyRepository.findById(id);
    if (!existingProperty) {
      throw new NotFoundError('Property');
    }

    // If agentId is being updated, verify the new agent exists and is active
    if (dto.agentId) {
      const agent = await this.agentRepository.findById(dto.agentId);
      if (!agent) {
        throw new ValidationError(`Agent with id ${dto.agentId} not found`);
      }
      if (!agent.isActive) {
        throw new ValidationError(`Agent with id ${dto.agentId} is not active`);
      }
    }

    // Merge update data with proper typing
    const updateData: Partial<IProperty> = {
      ...dto,
      address: dto.address ? { ...existingProperty.address, ...dto.address } : undefined,
      features: dto.features ? { ...existingProperty.features, ...dto.features } : undefined,
    };
    
    const updatedProperty = await this.propertyRepository.update(id, updateData);
    this.logger.info(`Property updated successfully with id: ${id}`);
    
    return updatedProperty;
  }

  async delete(id: string): Promise<boolean> {
    this.logger.info(`PropertyService.delete called with id: ${id}`);

    if (!id || id.trim() === '') {
      throw new ValidationError('Property ID is required');
    }

    // Check if property exists
    const existingProperty = await this.propertyRepository.findById(id);
    if (!existingProperty) {
      throw new NotFoundError('Property');
    }

    const deleted = await this.propertyRepository.delete(id);
    
    if (deleted) {
      this.logger.info(`Property deleted successfully with id: ${id}`);
    }

    return deleted;
  }

  async searchProperties(query: PropertyQueryDto): Promise<IProperty[]> {
    this.logger.info('PropertyService.searchProperties called', { query });

    let properties = await this.propertyRepository.findAll();

    // Filter by type
    if (query.type) {
      properties = properties.filter(p => p.type === query.type);
    }

    // Filter by status
    if (query.status) {
      properties = properties.filter(p => p.status === query.status);
    }

    // Filter by price range
    if (query.minPrice !== undefined) {
      properties = properties.filter(p => p.price >= query.minPrice!);
    }
    if (query.maxPrice !== undefined) {
      properties = properties.filter(p => p.price <= query.maxPrice!);
    }

    // Filter by location
    if (query.city) {
      properties = properties.filter(p => 
        p.address.city.toLowerCase().includes(query.city!.toLowerCase())
      );
    }
    if (query.state) {
      properties = properties.filter(p => 
        p.address.state.toLowerCase().includes(query.state!.toLowerCase())
      );
    }

    // Filter by features
    if (query.bedrooms !== undefined) {
      properties = properties.filter(p => p.features.bedrooms >= query.bedrooms!);
    }
    if (query.bathrooms !== undefined) {
      properties = properties.filter(p => p.features.bathrooms >= query.bathrooms!);
    }
    if (query.minSqft !== undefined) {
      properties = properties.filter(p => p.features.sqft >= query.minSqft!);
    }
    if (query.maxSqft !== undefined) {
      properties = properties.filter(p => p.features.sqft <= query.maxSqft!);
    }

    this.logger.info(`PropertyService.searchProperties found ${properties.length} properties`);
    return properties;
  }

  async getPropertiesByStatus(status: PropertyStatus): Promise<IProperty[]> {
    this.logger.info(`PropertyService.getPropertiesByStatus called with status: ${status}`);
    return await this.propertyRepository.findByStatus(status);
  }

  async getPropertiesByType(type: PropertyType): Promise<IProperty[]> {
    this.logger.info(`PropertyService.getPropertiesByType called with type: ${type}`);
    return await this.propertyRepository.findByType(type);
  }

  async getPropertiesByPriceRange(minPrice: number, maxPrice: number): Promise<IProperty[]> {
    this.logger.info(`PropertyService.getPropertiesByPriceRange called`, { minPrice, maxPrice });
    
    if (minPrice < 0 || maxPrice < 0) {
      throw new ValidationError('Price values must be positive');
    }
    if (minPrice > maxPrice) {
      throw new ValidationError('Minimum price cannot be greater than maximum price');
    }

    return await this.propertyRepository.findByPriceRange(minPrice, maxPrice);
  }

  async getPropertiesByAgent(agentId: string): Promise<IProperty[]> {
    this.logger.info(`PropertyService.getPropertiesByAgent called with agentId: ${agentId}`);
    
    if (!agentId || agentId.trim() === '') {
      throw new ValidationError('Agent ID is required');
    }

    // Verify agent exists
    const agent = await this.agentRepository.findById(agentId);
    if (!agent) {
      throw new NotFoundError('Agent');
    }

    const allProperties = await this.propertyRepository.findAll();
    const agentProperties = allProperties.filter(p => p.agentId === agentId);
    
    this.logger.info(`Found ${agentProperties.length} properties for agent ${agentId}`);
    return agentProperties;
  }

  private validateCreatePropertyDto(dto: CreatePropertyDto): void {
    if (!dto.title || dto.title.trim() === '') {
      throw new ValidationError('Property title is required');
    }
    if (!dto.description || dto.description.trim() === '') {
      throw new ValidationError('Property description is required');
    }
    if (!dto.price || dto.price <= 0) {
      throw new ValidationError('Valid property price is required');
    }
    if (!dto.type || !Object.values(PropertyType).includes(dto.type)) {
      throw new ValidationError('Valid property type is required');
    }
    if (!dto.status || !Object.values(PropertyStatus).includes(dto.status)) {
      throw new ValidationError('Valid property status is required');
    }
    if (!dto.address) {
      throw new ValidationError('Property address is required');
    }
    if (!dto.address.street || dto.address.street.trim() === '') {
      throw new ValidationError('Property street address is required');
    }
    if (!dto.address.city || dto.address.city.trim() === '') {
      throw new ValidationError('Property city is required');
    }
    if (!dto.address.state || dto.address.state.trim() === '') {
      throw new ValidationError('Property state is required');
    }
    if (!dto.address.zipCode || dto.address.zipCode.trim() === '') {
      throw new ValidationError('Property zip code is required');
    }
    if (!dto.features) {
      throw new ValidationError('Property features are required');
    }
    if (!dto.features.bedrooms || dto.features.bedrooms < 0) {
      throw new ValidationError('Valid number of bedrooms is required');
    }
    if (!dto.features.bathrooms || dto.features.bathrooms < 0) {
      throw new ValidationError('Valid number of bathrooms is required');
    }
    if (!dto.features.sqft || dto.features.sqft <= 0) {
      throw new ValidationError('Valid square footage is required');
    }
    if (!dto.agentId || dto.agentId.trim() === '') {
      throw new ValidationError('Agent ID is required');
    }
  }
}