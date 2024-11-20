import {projectApi} from '../projectApi';

import {volunteerProjectAdapter} from './volunteerProjectAdapter';
import {volunteerProjectApi} from './volunteerProjectApi';
import {
  CreateApplicationParams,
  ViewVolunteerProjects,
} from './volunteerProjectTypes';

async function getList(): Promise<ViewVolunteerProjects[]> {
  const volunteerProjectAPI = await projectApi.getList();
  return volunteerProjectAPI.map((project: any) =>
    volunteerProjectAdapter.toVolunteerProject(project),
  );
}

async function createApplication(data: CreateApplicationParams) {
  await volunteerProjectApi.createApplication(data);
}

export const volunteerProjectService = {
  getList,
  createApplication,
};
