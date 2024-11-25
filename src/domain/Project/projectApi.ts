import {api} from '@api';

import {ViewOngProjectsAPI} from './Ong/ongProjectTypes';

const PROJECT_PATH = 'project';

export async function getList({
  ongId,
}: {
  ongId?: string;
} = {}): Promise<ViewOngProjectsAPI[]> {
  const url = `${PROJECT_PATH}${ongId ? '?ongId=' + ongId : ''}`;
  const response = await api.get<ViewOngProjectsAPI[]>(url);

  return response.data;
}

export const projectApi = {
  getList,
};
