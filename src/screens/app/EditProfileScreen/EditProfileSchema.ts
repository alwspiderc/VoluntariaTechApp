import {z} from 'zod';

// email: string; // 'sorrir@ong.com';
// name: string; // 'Sorrir';
// cnpj: string; // '33.864.774/0001-10';
// linkImg: string; // 'https://avatars.githubusercontent.com/u/57070379?v=4';

// {
//   "email": "ester@volunter.com",
//   "name": "Ester Costa",
//   "cpf": "958.894.090-77",
//   "skills": "React native",
//   "linkImg": "https://avatars.githubusercontent.com/u/57070379?v=4"
// }

export const editProfileOngSchema = z.object({
  email: z.string().email('Email inválido'),
  name: z.string().min(3, 'No mínimo 3 caracteres'),
  cnpj: z.string().min(14, 'No mínimo 14 caracteres'),
  linkImg: z.string().url('URL inválida'),
  // about: z.string().min(10, 'No mínimo 10 caracteres'),
});

export type EditProfileOngSchema = z.infer<typeof editProfileOngSchema>;

export const editProfileVolunteerSchema = z.object({
  email: z.string().email('Email inválido'),
  name: z.string().min(3, 'No mínimo 3 caracteres'),
  cpf: z.string().min(14, 'No mínimo 14 caracteres'),
  skills: z.string().min(3, 'No mínimo 3 caracteres'),
  linkImg: z.string().url('URL inválida'),
  // about: z.string().min(10, 'No mínimo 10 caracteres'),
});

export type EditProfileVolunteerSchema = z.infer<
  typeof editProfileVolunteerSchema
>;
