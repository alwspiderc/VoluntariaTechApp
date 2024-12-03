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

async function updateApplicationStatus(
  applicationId: string,
  status: string,
): Promise<void> {
  const url = `${APPLICATION_PATH}/${applicationId}`;
  await api.patch(url, {status});
}

export const OngApplicationApi = {
  getList,
  updateApplicationStatus,
};
