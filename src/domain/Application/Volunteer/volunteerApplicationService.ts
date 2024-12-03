import {volunteerApplicationAdapter} from './volunteerApplicationAdapter';
import {volunteerApplicationApi} from './volunteerApplicationApi';
import {
  ApplicationVolunteer,
  CreateApplicationParams,
} from './volunteerApplicationTypes';

async function getList(): Promise<ApplicationVolunteer[]> {
  const volunteerApplicationAPI = await volunteerApplicationApi.getList();
  return volunteerApplicationAPI.map(
    volunteerApplicationAdapter.toVolunteerApplication,
  );
}

async function createApplication(data: CreateApplicationParams) {
  await volunteerApplicationApi.create(data);
}

export const volunteerApplicationService = {
  getList,
  createApplication,
};
