import {User, UserAPI} from '../userTypes';

export interface UserVolunteer {
  id: number; // 6735d0e39f8dab0002f9832a;
  name: string; // 'Ester';
  cpf: string; // '958.894.090-77';
  skills: string; // 'React Native';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  applications: [];
  userId: User;
  description: string; // 'Ajudar a sorrir';
  createdAt: string; // '2024-11-14T10:28:51.932Z';
  updatedAt: string; // '2024-11-14T10:28:51.932Z';
}

export interface UserVolunteerAPI {
  _id: number; // 6735d0e39f8dab0002f9832a;
  name: string; // 'Ester';
  cpf: string; // '958.894.090-77';
  skills: string; // 'React Native';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  applications: [];
  userId: UserAPI;
  description: string;
  createdAt: string; // '2024-11-14T10:28:51.932Z';
  updatedAt: string; // '2024-11-14T10:28:51.932Z';
  __v: number; // 0;
}

export interface UpdateUserVolunteerParams {
  name: string; // 'Sorrir';
  cpf: string; // '33.864.774/0001-10';
  linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';
  description: string;
}
