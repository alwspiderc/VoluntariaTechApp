import {userOngAdapter} from './userOngAdapter';
import {userOngApi} from './userOngApi';
import {UserOng} from './userOngTypes';

async function getById(id: String): Promise<UserOng> {
  const userOngAPI = await userOngApi.getById(id);
  return userOngAdapter.toUserOng(userOngAPI);
}
async function update(id: string, data: any): Promise<UserOng> {
  const userOngAPI = await userOngApi.update(id, data);
  return userOngAdapter.toUserOng(userOngAPI);
}

export const userOngService = {
  getById,
  update,
};
