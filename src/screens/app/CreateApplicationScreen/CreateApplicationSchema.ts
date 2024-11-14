import {z} from 'zod';

export const createApplicationSchema = z.object({
  availability: z.string().min(10, 'Não deve ter menos de 10 caracteres'),
  motivation: z.string().min(10, 'Não deve ter menos de 10 caracteres'),
});

export type CreateApplicationSchema = z.infer<typeof createApplicationSchema>;
