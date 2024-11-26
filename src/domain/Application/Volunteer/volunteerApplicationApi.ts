import {api} from '@api';

import {
  ApplicationVolunteerAPI,
  CreateApplicationParams,
} from './volunteerApplicationTypes';

const APPLICATION_PATH = 'application';

async function getList(
  voluntaryId: string,
): Promise<ApplicationVolunteerAPI[]> {
  const url = `${APPLICATION_PATH}${
    voluntaryId ? '?voluntaryId=' + voluntaryId : ''
  }`;
  const response = await api.get<ApplicationVolunteerAPI[]>(url);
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
