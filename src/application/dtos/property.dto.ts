import { PropertyType, PropertyStatus, IAddress, IPropertyFeatures } from '../../core/entities/index.js';

export interface CreatePropertyDto {
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  address: IAddress;
  features: IPropertyFeatures;
  images?: string[];
  agentId: string;
}

export interface UpdatePropertyDto {
  title?: string;
  description?: string;
  price?: number;
  type?: PropertyType;
  status?: PropertyStatus;
  address?: Partial<IAddress>;
  features?: Partial<IPropertyFeatures>;
  images?: string[];
  agentId?: string;
}

export interface PropertyQueryDto {
  type?: PropertyType;
  status?: PropertyStatus;
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  state?: string;
  bedrooms?: number;
  bathrooms?: number;
  minSqft?: number;
  maxSqft?: number;
}

export interface PropertyResponseDto {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  address: IAddress;
  features: IPropertyFeatures;
  images: string[];
  agentId: string;
  listingDate: Date;
  updatedAt: Date;
  createdAt: Date;
}