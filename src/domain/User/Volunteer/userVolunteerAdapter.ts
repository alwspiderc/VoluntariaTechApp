import {UserVolunteer, UserVolunteerAPI} from './userVolunteerTypes';

function toUserVolunteer(user: UserVolunteerAPI): UserVolunteer {
  return {
    id: user._id,
    name: user.name,
    cpf: user.cpf,
    skills: user.skills,
    linkImg: user.linkImg,
    description: user.description,
    applications: user.applications,
    userId: {
      id: user.userId._id,
      email: user.userId.email,
      password: user.userId.password,
      userType: user.userId.userType,
    },
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export const userVolunteerAdapter = {
  toUserVolunteer,
};
