import {projectApi} from './projectApi';

async function create(
  name: string,
  description: string,
  communityLink: string,
  deliveryDate: string,
  ongId: string,
) {
  await projectApi.create(
    name,
    description,
    communityLink,
    deliveryDate,
    ongId,
  );
}

export const projectService = {
  create,
};
