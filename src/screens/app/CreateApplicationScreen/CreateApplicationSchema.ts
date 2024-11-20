import {z} from 'zod';

export const createApplicationSchema = z.object({
  voluntaryId: z.string(),
  projectId: z.string(),
  availability: z.string().min(10, 'Não deve ter menos de 10 caracteres'),
  description: z.string().min(10, 'Não deve ter menos de 10 caracteres'),
  status: z.string().optional(),
});

export type CreateApplicationSchema = z.infer<typeof createApplicationSchema>;
