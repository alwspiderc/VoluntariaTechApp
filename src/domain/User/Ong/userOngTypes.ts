import {User, UserAPI} from '../userTypes';

export interface UserOng {
  id: string; // 6735d7969f8dab0002f98331;
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  projects: [];
  userId: User;
}

export interface UserOngAPI {
  _id: string; // 6735d7969f8dab0002f98331;
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  projects: [];
  userId: UserAPI;
  __v: number; // 0;
}

// "email": "sorrir@ong.com",
// "name": "Sorriso Alegre",
// "cnpj": "33.864.774/0001-10",
// "linkImg": "https://avatars.githubusercontent.com/u/57070379?v=4"
export interface UpdateUserOngParams {
  email: string; // 'sorrir@ong.com';
  name: string; // 'Sorrir';
  cnpj: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
}
