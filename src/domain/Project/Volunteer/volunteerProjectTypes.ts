import {Ong, OngAPI} from '../Ong';

export interface ViewVolunteerProjects {
  active: boolean;
  id: string;
  name: string;
  description: string;
  communityLink: string;
  volunteers?: ViewVolunteers[];
  status: string;
  deliveryDate: string;
  type: string;
  ongId?: Ong;
  createdAt: string;
  updatedAt: string;
}

export interface ViewVolunteerProjectsAPI {
  active: boolean;
  _id: string;
  name: string;
  description: string;
  communityLink: string;
  volunteers?: ViewVolunteersAPI[];
  status: string;
  deliveryDate: string;
  type: string;
  ongId: OngAPI;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface ViewVolunteers {
  id: number;
  name: string;
  imageURL: string;
  status: string;
  skills: string;
  availability?: string;
  reason?: string;
}

export interface ViewVolunteersAPI {
  id: number;
  name: string;
  imageURL: string;
  status: string;
  skills: string;
  availability?: string;
  reason?: string;
}

export interface CreateApplicationParams {
  voluntaryId: string;
  projectId: string;
  availability: string;
  description: string;
  status?: string | undefined;
}
