import {UserOng, UserOngAPI} from './userOngTypes';

function toUserOng(user: UserOngAPI): UserOng {
  return {
    id: user._id,
    name: user.name,
    cnpj: user.cnpj,
    linkImg: user.linkImg,
    projects: user.projects,
    userId: {
      id: user.userId.id,
      email: user.userId.email,
      password: user.userId.password,
      userType: user.userId.userType,
    },
  };
}

export const userOngAdapter = {
  toUserOng,
};
