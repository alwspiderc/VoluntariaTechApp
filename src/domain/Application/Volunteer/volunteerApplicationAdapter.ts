import {
  ApplicationVolunteer,
  ApplicationVolunteerAPI,
} from './volunteerApplicationTypes';

function toVolunteerApplication(
  application: ApplicationVolunteerAPI,
): ApplicationVolunteer {
  return {
    id: application._id,
    voluntaryId: {
      id: application.voluntaryId._id,
      name: application.voluntaryId.name,
      cpf: application.voluntaryId.cpf,
      skills: application.voluntaryId.skills,
      linkImg: application.voluntaryId.linkImg,
      applications: application.voluntaryId.applications,
      userId: application.voluntaryId.userId,
      description: application.voluntaryId.description,
      createdAt: application.voluntaryId.createdAt,
      updatedAt: application.voluntaryId.updatedAt,
    },
    status: application.status,
    availability: application.availability,
    description: application.description,
    projectId: {
      applications: application.projectId.applications,
      id: application.projectId._id,
      name: application.projectId.name,
      description: application.projectId.description,
      communityLink: application.projectId.communityLink,
      type: application.projectId.type,
      volunteers: application.projectId.volunteers,
      status: application.projectId.status,
      active: application.projectId.active,
      deliveryDate: application.projectId.deliveryDate,
      ongId: {
        id: application.projectId.ongId._id,
        name: application.projectId.ongId.name,
        linkImg: application.projectId.ongId.linkImg,
      },
      createdAt: application.projectId.createdAt,
      updatedAt: application.projectId.updatedAt,
    },
    createdAt: application.createdAt,
    updatedAt: application.updatedAt,
  };
}

export const volunteerApplicationAdapter = {
  toVolunteerApplication,
};
