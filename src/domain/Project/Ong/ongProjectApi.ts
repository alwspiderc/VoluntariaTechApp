import {api} from '@api';

import {CreateProjectParams, ViewOngProjectsAPI} from './ongProjectTypes';

const PROJECT_PATH = 'project';

async function create({
  name,
  type,
  description,
  communityLink,
  deliveryDate,
  ongId,
}: CreateProjectParams) {
  await api.post(PROJECT_PATH, {
    name,
    type,
    description,
    communityLink,
    deliveryDate,
    ongId,
  });
}

async function update(id: string, params: CreateProjectParams) {
  await api.put(`${PROJECT_PATH}/${id}`, params);
}

export async function getList({
  ongId,
}: {
  ongId: string;
}): Promise<ViewOngProjectsAPI[]> {
  const url: string = `${PROJECT_PATH}${'?ongId=' + ongId}`;
  const response = await api.get<ViewOngProjectsAPI[]>(url);

  return response.data;
}

export const ongProjectApi = {
  create,
  update,
  getList,
};
