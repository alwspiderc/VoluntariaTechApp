import {api} from '@api';

import {CreateProjectParams} from './ongProjectTypes';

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

export const ongProjectApi = {
  create,
  update,
};
