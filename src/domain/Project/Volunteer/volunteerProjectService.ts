import {projectApi} from '../projectApi';

import {volunteerProjectAdapter} from './volunteerProjectAdapter';
import {ViewVolunteerProjects} from './volunteerProjectTypes';

async function getList(): Promise<ViewVolunteerProjects[]> {
  const volunteerProjectAPI = await projectApi.getList();
  return volunteerProjectAPI.map((project: any) =>
    volunteerProjectAdapter.toVolunteerProject(project),
  );
}

export const volunteerProjectService = {
  getList,
};
