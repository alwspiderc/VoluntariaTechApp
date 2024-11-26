import {OngApplicationAdapter} from './OngApplicationAdapter';
import {OngApplicationApi} from './OngApplicationApi';
import {ApplicationOng} from './OngApplicationTypes';

async function getList(projectId: string): Promise<ApplicationOng[]> {
  const volunteerApplicationAPI = await OngApplicationApi.getList(projectId);

  return volunteerApplicationAPI.map(OngApplicationAdapter.toOngApplication);
}

export const OngApplicationService = {
  getList,
};
