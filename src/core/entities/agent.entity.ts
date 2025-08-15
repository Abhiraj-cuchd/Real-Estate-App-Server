export interface IContact {
  email: string;
  phone: string;
  website?: string;
}

export interface IAgent {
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