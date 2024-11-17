import {api} from '@api';

const PROJECT_PATH = 'project';

// {
//   "name": "Projeto sobre saúde",
//   "description": "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry",
//    "communityLink": "https://www.google.com/",
//    "deliveryDate": "2025-01-17T16:45:30",
//    "ongId": "6735d7969f8dab0002f9832e"
// }

async function create(
  name: string,
  description: string,
  communityLink: string,
  deliveryDate: string,
  ongId: string,
) {
  await api.post(PROJECT_PATH, {
    name,
    description,
    communityLink,
    deliveryDate,
    ongId,
  });
}

export const ongProjectApi = {
  create,
};
