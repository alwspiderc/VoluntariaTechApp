import {OngApplicationAdapter} from './OngApplicationAdapter';
import {OngApplicationApi} from './OngApplicationApi';
import {ApplicationOng} from './OngApplicationTypes';

async function getList(projectId: string): Promise<ApplicationOng[]> {
  const volunteerApplicationAPI = await OngApplicationApi.getList(projectId);

  return volunteerApplicationAPI.map(OngApplicationAdapter.toOngApplication);
}

async function updateApplicationStatus(
  applicationId: string,
  status: string,
): Promise<void> {
  await OngApplicationApi.updateApplicationStatus(applicationId, status);
}

export const OngApplicationService = {
  getList,
  updateApplicationStatus,
};
