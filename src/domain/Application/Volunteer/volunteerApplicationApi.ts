import {api} from '@api';

import {
  ApplicationVolunteerAPI,
  CreateApplicationParams,
} from './volunteerApplicationTypes';

const APPLICATION_PATH = 'application';

async function getList(): Promise<ApplicationVolunteerAPI[]> {
  const response = await api.get<ApplicationVolunteerAPI[]>(APPLICATION_PATH);
  return response.data;
}

async function create(data: CreateApplicationParams) {
  const response = await api.post(`${APPLICATION_PATH}`, data);
  return response.data;
}
export const volunteerApplicationApi = {
  getList,
  create,
};
