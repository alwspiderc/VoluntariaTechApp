export interface ApplicationVolunteer {
  id: string;
  voluntaryId: {
    id: string;
    name: string;
    cpf: string;
    skills: string;
    linkImg: string;
    applications: [];
    userId: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  };
  status: string;
  availability: string;
  description: string;
  projectId: {
    applications: [];
    id: string;
    name: string;
    description: string;
    communityLink: string;
    type: string;
    volunteers: [];
    status: string;
    active: boolean;
    deliveryDate: string;
    ongId: {
      id: string;
      name: string;
      linkImg: string;
    };
    createdAt: string;
    updatedAt: string;
  };

  createdAt: string;
  updatedAt: string;
}
export interface ApplicationVolunteerAPI {
  _id: string;
  voluntaryId: {
    _id: string;
    name: string;
    cpf: string;
    skills: string;
    linkImg: string;
    applications: [];
    userId: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
    description: string;
  };
  status: string;
  availability: string;
  description: string;
  projectId: {
    applications: [];
    _id: string;
    name: string;
    description: string;
    communityLink: string;
    type: string;
    volunteers: [];
    status: string;
    active: boolean;
    deliveryDate: string;
    ongId: {
      _id: string;
      name: string;
      linkImg: string;
    };
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  createdAt: string;
  updatedAt: string;
  __v: number;
}
export interface CreateApplicationParams {
  voluntaryId: string;
  projectId: string;
  availability: string;
  description: string;
  status?: string | undefined;
}
