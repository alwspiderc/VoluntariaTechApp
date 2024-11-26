import {api} from '@api';

import {ApplicationOngAPI} from './OngApplicationTypes';

const APPLICATION_PATH = 'application';

async function getList(projectId: string): Promise<ApplicationOngAPI[]> {
  const url = `${APPLICATION_PATH}${
    projectId ? '?projectId=' + projectId : ''
  }`;
  const response = await api.get<ApplicationOngAPI[]>(url);
  return response.data;
}

export const OngApplicationApi = {
  getList,
};
