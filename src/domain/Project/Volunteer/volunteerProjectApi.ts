import {api} from '@api';

import {
  CreateApplicationParams,
  ViewVolunteerProjectsAPI,
} from './volunteerProjectTypes';

const PROJECT_PATH = 'project';
const APPLICATION_PATH = 'application';

async function getList(): Promise<ViewVolunteerProjectsAPI[]> {
  const response = await api.get<ViewVolunteerProjectsAPI[]>(PROJECT_PATH);
  return response.data;
}

async function createApplication(data: CreateApplicationParams) {
  const response = await api.post(`${APPLICATION_PATH}`, data);
  return response.data;
}
export const volunteerProjectApi = {
  getList,
  createApplication,
};
