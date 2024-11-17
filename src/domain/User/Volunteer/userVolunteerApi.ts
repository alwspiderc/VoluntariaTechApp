import {api} from '@api';

import {UserVolunteerAPI} from './userVolunteerTypes';

export const VOLUNTEER_PATH = 'volunter';

async function getById(id: String): Promise<UserVolunteerAPI> {
  const response = await api.get<UserVolunteerAPI>(`${VOLUNTEER_PATH}/${id}`);
  return response.data;
}

async function update(
  id: string,
  data: UserVolunteerAPI,
): Promise<UserVolunteerAPI> {
  const response = await api.put<UserVolunteerAPI>(
    `${VOLUNTEER_PATH}/${id}`,
    data,
  );
  return response.data;
}

export const userVolunteerApi = {
  getById,
  update,
};
