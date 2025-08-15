import { IProperty, PropertyType, PropertyStatus } from '../../core/entities/index.js';
import { CreatePropertyDto, UpdatePropertyDto, PropertyQueryDto } from '../dtos/index.js';

export interface IPropertyService {
  getById(id: string): Promise<IProperty | null>;
  getAll(): Promise<IProperty[]>;
  create(dto: CreatePropertyDto): Promise<IProperty>;
  update(id: string, dto: UpdatePropertyDto): Promise<IProperty | null>;
  delete(id: string): Promise<boolean>;
  searchProperties(query: PropertyQueryDto): Promise<IProperty[]>;
  getPropertiesByStatus(status: PropertyStatus): Promise<IProperty[]>;
  getPropertiesByType(type: PropertyType): Promise<IProperty[]>;
  getPropertiesByPriceRange(minPrice: number, maxPrice: number): Promise<IProperty[]>;
  getPropertiesByAgent(agentId: string): Promise<IProperty[]>;
}