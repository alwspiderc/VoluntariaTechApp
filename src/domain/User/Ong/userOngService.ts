import {userOngAdapter} from './userOngAdapter';
import {userOngApi} from './userOngApi';
import {UpdateUserOngParams, UserOng} from './userOngTypes';

async function getById(id: String): Promise<UserOng> {
  const userOngAPI = await userOngApi.getById(id);
  return userOngAdapter.toUserOng(userOngAPI);
}
async function update(id: String, data: UpdateUserOngParams) {
  userOngApi.update(id, data);
}

export const userOngService = {
  getById,
  update,
};
