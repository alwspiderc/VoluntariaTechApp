import {projectApi} from '../projectApi';

import {ongProjectAdapter} from './ongProjectAdapter';
import {ongProjectApi} from './ongProjectApi';
import {CreateProjectParams, ViewOngProjects} from './ongProjectTypes';

async function create(params: CreateProjectParams) {
  await ongProjectApi.create(params);
}

async function getList(ongId: string): Promise<ViewOngProjects[]> {
  const ongProjectAPI = await projectApi.getList({ongId});
  return ongProjectAPI.map(ongProjectAdapter.toOngProject);
}

async function update(id: string, params: CreateProjectParams) {
  await ongProjectApi.update(id, params);
}

export const ongProjectService = {
  create,
  getList,
  update,
};
