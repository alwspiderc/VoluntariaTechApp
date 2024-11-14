import {z} from 'zod';

export const editProjectSchema = z.object({
  name: z.string().min(3, 'Nome do projeto deve ter no mínimo 3 caracteres'),
  description: z
    .string()
    .min(10, 'Descrição do projeto deve ter no mínimo 10 caracteres'),
  linkCommunity: z.string().url('Link da comunidade inválido'),
});

export type EditProjectSchema = z.infer<typeof editProjectSchema>;
