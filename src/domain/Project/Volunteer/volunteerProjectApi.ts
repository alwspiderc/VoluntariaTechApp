import {api} from '@api';

import {ViewVolunteerProjectsAPI} from './volunteerProjectTypes';

const PROJECT_PATH = 'project';

async function getList(): Promise<ViewVolunteerProjectsAPI[]> {
  const response = await api.get<ViewVolunteerProjectsAPI[]>(PROJECT_PATH);
  return response.data;
}

export const volunteerProjectApi = {
  getList,
};
