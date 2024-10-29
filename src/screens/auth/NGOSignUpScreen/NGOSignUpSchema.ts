import {z} from 'zod';

export const ngoSignUpSchema = z.object({
  name: z
    .string()
    .min(5, 'Nome muito curto')
    .max(50, 'nome muito longo')
    .transform(value => {
      return value
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
    }),
  email: z.string().email('email inválido'),
  companyRegistrationNumber: z.string().length(14, 'CNPJ inválido'),
  purpose: z.string().min(10, 'Propósito muito curto'),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
  confirmPassword: z.string(),
});

export type NGOSignUpSchema = z.infer<typeof ngoSignUpSchema>;
