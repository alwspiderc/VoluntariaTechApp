import {userVolunteerAdapter} from './userVolunteerAdapter';
import {userVolunteerApi} from './userVolunteerApi';
import {UserVolunteerAPI} from './userVolunteerTypes';

async function getById(id: String): Promise<UserVolunteerAPI> {
  const userVolunteerAPI = await userVolunteerApi.getById(id);
  return userVolunteerAdapter.toUserVolunteer(userVolunteerAPI);
}
async function update(id: string, data: any): Promise<UserVolunteerAPI> {
  const userVolunteerAPI = await userVolunteerApi.update(id, data);
  return userVolunteerAdapter.toUserVolunteer(userVolunteerAPI);
}

export const userVolunteerService = {
  getById,
  update,
};
