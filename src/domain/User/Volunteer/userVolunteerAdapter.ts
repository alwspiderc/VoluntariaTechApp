import {UserVolunteer, UserVolunteerAPI} from './userVolunteerTypes';

function toUserVolunteer(user: UserVolunteerAPI): UserVolunteer {
  return {
    id: user.id,
    name: user.name,
    cpf: user.cpf,
    skills: user.skills,
    linkImg: user.linkImg,
    applications: user.applications,
    userId: {
      id: user.userId.id,
      email: user.userId.email,
      password: user.userId.password,
      userType: user.userId.userType,
    },
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    __v: user.__v,
  };
}

export const userVolunteerAdapter = {
  toUserVolunteer,
};
