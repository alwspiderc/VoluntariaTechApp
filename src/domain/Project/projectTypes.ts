// [
//   {
//     "_id": "67362e8c9f8dab0002f98347",
//     "name": "Projeto sobre saúde",
//     "description": "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry",
//     "communityLink": "https://www.google.com/",
//     "volunteers": [],
//     "status": "AGUARDANDO",
//     "deliveryDate": "2025-01-17T19:45:30.000Z",
//     "ongId": null,
//     "createdAt": "2024-11-14T17:08:28.763Z",
//     "updatedAt": "2024-11-14T17:08:28.763Z",
//     "__v": 0
//   },
//   {
//     "_id": "673630b49f8dab0002f9834b",
//     "name": "Projeto sobre saúde",
//     "description": "is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry",
//     "communityLink": "https://www.google.com/",
//     "volunteers": [],
//     "status": "AGUARDANDO",
//     "deliveryDate": "2025-01-17T19:45:30.000Z",
//     "ongId": null,
//     "createdAt": "2024-11-14T17:17:40.704Z",
//     "updatedAt": "2024-11-14T17:17:40.704Z",
//     "__v": 0
//   }
// ]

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
