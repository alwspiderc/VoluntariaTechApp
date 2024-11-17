// {
//   "_id": "6739fcb9281886ff44f53fc6",
//   "name": "Projeto sobre saúde",
//   "description": "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry",
//   "communityLink": "https://www.google.com/",
//   "volunteers": [],
//   "status": "AGUARDANDO",
//   "active": true,
//   "deliveryDate": "2025-01-17T19:45:30.000Z",
//   "ongId": null,
//   "createdAt": "2024-11-17T14:24:57.171Z",
//   "updatedAt": "2024-11-17T14:24:57.171Z",
//   "__v": 0
// }

export interface Project {
  id: number;
  title: string;
  details: string;
  type: string;
  date: string;
  imageURL: string;
  members: Member[];
  numberMembers: number;
}

export interface Member {
  id: number;
  name: string;
  imageURL: string;
  status: string;
  skills: string;
  availability?: string;
  reason?: string;
}

export interface MyProject {
  id: number;
  title: string;
  details: string;
  type: string;
  date: string;
  imageURL: string;
  status: string;
  numberMembers: number;
}
