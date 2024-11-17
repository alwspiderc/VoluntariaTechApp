import {userVolunteerAdapter} from './userVolunteerAdapter';
import {userVolunteerApi} from './userVolunteerApi';
import {UserVolunteer} from './userVolunteerTypes';

async function getById(id: String): Promise<UserVolunteer> {
  const userVolunteerAPI = await userVolunteerApi.getById(id);
  return userVolunteerAdapter.toUserVolunteer(userVolunteerAPI);
}
async function update(id: string, data: any) {
  userVolunteerApi.update(id, data);
}

export const userVolunteerService = {
  getById,
  update,
};
