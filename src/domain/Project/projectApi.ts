import {api} from '@api';

import {ViewOngProjectsAPI} from './Ong/ongProjectTypes';

const PROJECT_PATH = 'project';

export async function getList(): Promise<ViewOngProjectsAPI[]> {
  const response = await api.get<ViewOngProjectsAPI[]>(PROJECT_PATH);
  return response.data;
}

export const projectApi = {
  getList,
};
