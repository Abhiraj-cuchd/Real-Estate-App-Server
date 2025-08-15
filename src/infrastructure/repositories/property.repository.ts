import { injectable, inject } from 'inversify';
import type { IRepository, IQueryOptions, IPaginatedResult, ILogger } from '../../core/interfaces/index.js';
import type { IProperty } from '../../core/entities/index.js';
import { PropertyType, PropertyStatus } from '../../core/entities/index.js';
import { TYPES } from '../di/types.js';
import { v4 as uuidv4 } from 'uuid';

@injectable()
export class PropertyRepository implements IRepository<IProperty> {
  private properties: IProperty[] = [];

  constructor(
    @inject(TYPES.Logger) private logger: ILogger
  ) {
    this.initializeSampleData();
  }

  async findById(id: string): Promise<IProperty | null> {
    this.logger.debug(`PropertyRepository.findById called with id: ${id}`);
    const property = this.properties.find(p => p.id === id) ?? null;
    this.logger.debug(`PropertyRepository.findById result:`, { found: !!property });
    return property;
  }

  async findAll(): Promise<IProperty[]> {
    this.logger.debug('PropertyRepository.findAll called');
    this.logger.debug(`PropertyRepository.findAll result: ${this.properties.length} properties`);
    return [...this.properties];
  }

  async create(propertyData: Omit<IProperty, 'id'>): Promise<IProperty> {
    this.logger.debug('PropertyRepository.create called', { propertyData });
    
    const newProperty: IProperty = {
      ...propertyData,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.properties.push(newProperty);
    this.logger.info(`Property created with id: ${newProperty.id}`);
    return newProperty;
  }

  async update(id: string, updateData: Partial<IProperty>): Promise<IProperty | null> {
    this.logger.debug(`PropertyRepository.update called with id: ${id}`, { updateData });
    
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) {
      this.logger.warn(`Property with id ${id} not found for update`);
      return null;
    }

    const currentProperty = this.properties[index]!; // We already checked that index is valid
    const updatedProperty: IProperty = {
      id: currentProperty.id,
      title: updateData.title ?? currentProperty.title,
      description: updateData.description ?? currentProperty.description,
      price: updateData.price ?? currentProperty.price,
      type: updateData.type ?? currentProperty.type,
      status: updateData.status ?? currentProperty.status,
      address: updateData.address ? { ...currentProperty.address, ...updateData.address } : currentProperty.address,
      features: updateData.features ? { ...currentProperty.features, ...updateData.features } : currentProperty.features,
      images: updateData.images ?? currentProperty.images,
      agentId: updateData.agentId ?? currentProperty.agentId,
      listingDate: currentProperty.listingDate,
      createdAt: currentProperty.createdAt,
      updatedAt: new Date(),
    };
    this.properties[index] = updatedProperty;

    this.logger.info(`Property updated with id: ${id}`);
    return this.properties[index];
  }

  async delete(id: string): Promise<boolean> {
    this.logger.debug(`PropertyRepository.delete called with id: ${id}`);
    
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) {
      this.logger.warn(`Property with id ${id} not found for deletion`);
      return false;
    }

    this.properties.splice(index, 1);
    this.logger.info(`Property deleted with id: ${id}`);
    return true;
  }

  async findByStatus(status: PropertyStatus): Promise<IProperty[]> {
    this.logger.debug(`PropertyRepository.findByStatus called with status: ${status}`);
    const properties = this.properties.filter(p => p.status === status);
    this.logger.debug(`PropertyRepository.findByStatus result: ${properties.length} properties`);
    return properties;
  }

  async findByType(type: PropertyType): Promise<IProperty[]> {
    this.logger.debug(`PropertyRepository.findByType called with type: ${type}`);
    const properties = this.properties.filter(p => p.type === type);
    this.logger.debug(`PropertyRepository.findByType result: ${properties.length} properties`);
    return properties;
  }

  async findByPriceRange(minPrice: number, maxPrice: number): Promise<IProperty[]> {
    this.logger.debug(`PropertyRepository.findByPriceRange called`, { minPrice, maxPrice });
    const properties = this.properties.filter(p => p.price >= minPrice && p.price <= maxPrice);
    this.logger.debug(`PropertyRepository.findByPriceRange result: ${properties.length} properties`);
    return properties;
  }

  private initializeSampleData(): void {
    const sampleProperties: IProperty[] = [
      {
        id: uuidv4(),
        title: "Modern Downtown Condo",
        description: "Beautiful 2-bedroom condo in the heart of downtown with stunning city views.",
        price: 450000,
        type: PropertyType.RESIDENTIAL,
        status: PropertyStatus.ACTIVE,
        address: {
          street: "123 Main St, Apt 15B",
          city: "New York",
          state: "NY",
          zipCode: "10001",
          country: "USA",
          latitude: 40.7128,
          longitude: -74.0060
        },
        features: {
          bedrooms: 2,
          bathrooms: 2,
          sqft: 1200,
          yearBuilt: 2018,
          parking: 1,
          amenities: ["Gym", "Rooftop Deck", "Concierge"]
        },
        images: [
          "https://example.com/image1.jpg",
          "https://example.com/image2.jpg"
        ],
        agentId: "agent-1",
        listingDate: new Date('2024-01-15'),
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15')
      },
      {
        id: uuidv4(),
        title: "Suburban Family Home",
        description: "Spacious 4-bedroom family home with large backyard in quiet neighborhood.",
        price: 650000,
        type: PropertyType.RESIDENTIAL,
        status: PropertyStatus.ACTIVE,
        address: {
          street: "456 Oak Avenue",
          city: "Suburbia",
          state: "CA",
          zipCode: "90210",
          country: "USA",
          latitude: 34.0522,
          longitude: -118.2437
        },
        features: {
          bedrooms: 4,
          bathrooms: 3,
          sqft: 2500,
          lotSize: 8000,
          yearBuilt: 2005,
          parking: 2,
          amenities: ["Swimming Pool", "Garden", "Garage"]
        },
        images: [
          "https://example.com/image3.jpg",
          "https://example.com/image4.jpg"
        ],
        agentId: "agent-2",
        listingDate: new Date('2024-02-01'),
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-01')
      }
    ];

    this.properties = sampleProperties;
    this.logger.info(`Initialized PropertyRepository with ${sampleProperties.length} sample properties`);
  }
}