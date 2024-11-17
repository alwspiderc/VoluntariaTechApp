import {api} from '@api';

import {UserOngAPI} from './userOngTypes';

export const ONG_PATH = 'ong';

async function getById(id: String): Promise<UserOngAPI> {
  const response = await api.get<UserOngAPI>(`${ONG_PATH}/${id}`);
  return response.data;
}

async function update(id: string, data: UserOngAPI): Promise<UserOngAPI> {
  const response = await api.put<UserOngAPI>(`${ONG_PATH}/${id}`, data);
  return response.data;
}

export const userOngApi = {
  getById,
  update,
};
