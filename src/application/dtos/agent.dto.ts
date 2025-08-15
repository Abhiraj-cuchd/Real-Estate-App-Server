import { IContact } from '../../core/entities/index.js';

export interface CreateAgentDto {
  firstName: string;
  lastName: string;
  contact: IContact;
  licenseNumber: string;
  agency?: string;
  bio?: string;
  profileImage?: string;
  specializations: string[];
  yearsExperience: number;
}

export interface UpdateAgentDto {
  firstName?: string;
  lastName?: string;
  contact?: Partial<IContact>;
  licenseNumber?: string;
  agency?: string;
  bio?: string;
  profileImage?: string;
  specializations?: string[];
  yearsExperience?: number;
  isActive?: boolean;
}

export interface AgentResponseDto {
  id: string;
  firstName: string;
  lastName: string;
  contact: IContact;
  licenseNumber: string;
  agency?: string;
  bio?: string;
  profileImage?: string;
  specializations: string[];
  yearsExperience: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}