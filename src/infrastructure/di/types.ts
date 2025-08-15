export const TYPES = {
  // Repositories
  PropertyRepository: Symbol.for('PropertyRepository'),
  AgentRepository: Symbol.for('AgentRepository'),
  
  // Services
  PropertyService: Symbol.for('PropertyService'),
  AgentService: Symbol.for('AgentService'),
  
  // Infrastructure
  Logger: Symbol.for('Logger'),
  Database: Symbol.for('Database'),
  
  // External Services
  FileStorageService: Symbol.for('FileStorageService'),
  EmailService: Symbol.for('EmailService'),
} as const;