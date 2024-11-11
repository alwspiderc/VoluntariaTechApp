import {z} from 'zod';

export const volunteerSignUpSchema = z
  .object({
    fullName: z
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

    cpf: z
      .string()
      .length(11, 'CPF deve ter 11 dígitos')
      .regex(/^\d+$/, 'CPF deve conter apenas números'),
    skills: z.string().min(1, 'Deve ter pelo menos uma habilidade'),
    availability: z.string().min(1, 'Deve ter pelo menos uma disponibilidade'),
    linkImg: z.string().url('URL inválida'),
    applications: z.array(z.string()),
    preferences: z.string().min(1, 'Deve ter pelo menos uma preferência'),
    userType: z.enum(['volunteer']),
    password: z
      .string()
      .min(6, 'Senha deve ter no mínimo 8 caracteres')
      .max(20, 'Senha deve ter no máximo 20 caracteres'),
    passwordConfirmation: z
      .string()
      .min(6, 'Senha deve ter no mínimo 8 caracteres')
      .max(20, 'Senha deve ter no máximo 20 caracteres'),
  })
  .refine(data => data.password === data.passwordConfirmation, {
    message: 'As senhas não coincidem',
    path: ['passwordConfirmation'],
  });

export type VolunteerSignUpSchema = z.infer<typeof volunteerSignUpSchema>;
