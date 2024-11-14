import {z} from 'zod';

export const editProfileSchema = z.object({
  name: z.string().min(3, 'No mínimo 3 caracteres'),
  about: z.string().min(10, 'No mínimo 10 caracteres'),
});

export type EditProfileSchema = z.infer<typeof editProfileSchema>;
