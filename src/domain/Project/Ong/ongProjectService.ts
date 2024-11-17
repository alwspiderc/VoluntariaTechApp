import {ongProjectApi} from './ongProjectApi';

async function create(
  name: string,
  description: string,
  communityLink: string,
  deliveryDate: string,
  ongId: string,
) {
  await ongProjectApi.create(
    name,
    description,
    communityLink,
    deliveryDate,
    ongId,
  );
}

export const ongProjectService = {
  create,
};
