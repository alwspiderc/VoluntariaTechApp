import {api} from '@api';

import {CreateApplicationParams} from './volunteerApplicationTypes';

const APPLICATION_PATH = 'application';

async function create(data: CreateApplicationParams) {
  const response = await api.post(`${APPLICATION_PATH}`, data);
  return response.data;
}
export const volunteerApplicationApi = {
  create,
};
