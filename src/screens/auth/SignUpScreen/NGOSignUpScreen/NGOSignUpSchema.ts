import {UserTypeEnum} from '@enums';
import {z} from 'zod';

export const ngoSignUpSchema = z
  .object({
    name: z
      .string()
      .min(5, 'Nome muito curto')
      .max(50, 'nome muito longo')
      .transform(value => {
        return value
          .split(' ')
          .map(
            word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
          )
          .join(' ');
      }),
    email: z.string().email('email inválido'),
    cnpj: z
      .string()
      .length(18, 'CNPJ deve ter 18 dígitos')
      .regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}\-\d{2}$/, 'CNPJ inválido'),
    linkImg: z.string().url('Link de imagem inválido'),
    userType: z.enum([UserTypeEnum.ONG]),
    password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
    confirmPassword: z
      .string()
      .min(6, 'Senha deve ter no mínimo 6 caracteres')
      .max(20, 'Senha deve ter no máximo 20 caracteres'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type NGOSignUpSchema = z.infer<typeof ngoSignUpSchema>;
