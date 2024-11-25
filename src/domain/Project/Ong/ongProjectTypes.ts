// TODO: DELETE THIS FILE

import {ViewVolunteers, ViewVolunteersAPI} from '../Volunteer';

export interface ViewOngProjects {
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

export interface ViewOngProjectsAPI {
  active: boolean;
  _id: string;
  name: string;
  description: string;
  communityLink: string;
  volunteers?: ViewVolunteersAPI[];
  status: string;
  deliveryDate: string;
  type: string;
  ongId?: OngAPI;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Ong {
  id: string;
  cnpj: string;
  linkImg: string;
  mission: string;
  name: string;
  projects: string[];
  userId: string;
}

export interface OngAPI {
  __v: number;
  _id: string;
  cnpj: string;
  linkImg: string;
  mission: string;
  name: string;
  projects: string[];
  userId: string;
}

export interface ViewVolunteersProjectsFilterParams {
  voluntaryId?: string;
}

export interface CreateProjectParams {
  name: string;
  type: string;
  description: string;
  communityLink: string;
  deliveryDate: string;
  ongId: string;
}
