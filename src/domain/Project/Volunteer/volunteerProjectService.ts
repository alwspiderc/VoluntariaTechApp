import {volunteerProjectAdapter} from './volunteerProjectAdapter';
import {volunteerProjectApi} from './volunteerProjectApi';
import {ViewVolunteerProjects} from './volunteerProjectTypes';

async function getList(): Promise<ViewVolunteerProjects[]> {
  const volunteerProjectAPI = await volunteerProjectApi.getList();
  return volunteerProjectAPI.map(volunteerProjectAdapter.toVolunteerProject);
}

export const volunteerProjectService = {
  getList,
};
