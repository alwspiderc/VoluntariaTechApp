import {User, UserAPI} from '../userTypes';

export interface UserOng {
  id: string; // 6735d7969f8dab0002f98331;
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  mission: string; // 'Ajudar a sorrir';
  projects: [];
  userId: User;
}

export interface UserOngAPI {
  _id: string; // 6735d7969f8dab0002f98331;
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  mission: string; // 'Ajudar a sorrir';
  projects: [];
  userId: UserAPI;
  __v: number; // 0;
}

export interface UpdateUserOngParams {
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  mission: string; // 'Ajudar a sorrir';
}
