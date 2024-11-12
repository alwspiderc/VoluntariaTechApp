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
}
