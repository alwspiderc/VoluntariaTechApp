import {
  ViewVolunteerProjects,
  ViewVolunteerProjectsAPI,
} from './volunteerProjectTypes';

function toVolunteerProject(
  project: ViewVolunteerProjectsAPI,
): ViewVolunteerProjects {
  return {
    active: project.active,
    id: project._id,
    name: project.name,
    type: project.type,
    description: project.description,
    communityLink: project.communityLink,
    volunteers: project.volunteers,
    status: project.status,
    deliveryDate: project.deliveryDate,
    ongId: project.ongId
      ? {
          id: project.ongId._id,
          cnpj: project.ongId.cnpj,
          linkImg: project.ongId.linkImg,
          mission: project.ongId.mission,
          name: project.ongId.name,
          projects: project.ongId.projects,
          userId: project.ongId.userId,
        }
      : undefined,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}

export const volunteerProjectAdapter = {
  toVolunteerProject,
};
