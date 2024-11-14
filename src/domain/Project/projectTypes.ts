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
