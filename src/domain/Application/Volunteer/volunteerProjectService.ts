import {volunteerApplicationApi} from './volunteerApplicationApi';
import {CreateApplicationParams} from './volunteerApplicationTypes';

async function createApplication(data: CreateApplicationParams) {
  await volunteerApplicationApi.create(data);
}

export const volunteerProjectService = {
  createApplication,
};
