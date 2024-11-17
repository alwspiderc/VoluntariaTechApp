import {z} from 'zod';

export const newProjectSchema = z.object({
  name: z.string().min(3, 'Nome do projeto deve ter no mínimo 3 caracteres'),
  description: z
    .string()
    .min(10, 'Descrição do projeto deve ter no mínimo 10 caracteres'),
  communityLink: z.string().url('Link da comunidade inválido'),
  deliveryDate: z.string().min(10, 'Data de entrega inválida'),
  ongId: z.string(),
});

export type NewProjectSchema = z.infer<typeof newProjectSchema>;
