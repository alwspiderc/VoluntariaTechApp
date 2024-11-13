import React from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';

import {
  Button,
  FormPasswordInput,
  FormTextInput,
  Screen,
  Text,
} from '@components';
import {AuthScreenProps} from '@routes';

import {ngoSignUpSchema, NGOSignUpSchema} from './NGOSignUpSchema';

export function NGOSignUpScreen({}: AuthScreenProps<'NGOSignUpScreen'>) {
  const {control, formState, handleSubmit} = useForm<NGOSignUpSchema>({
    resolver: zodResolver(ngoSignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      companyRegistrationNumber: '',
      purpose: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onChange',
  });

  function submitForm(formValues: NGOSignUpSchema) {
    console.log(formValues);
  }
  return (
    <Screen canGoBack scrollable>
      <Text preset="headingLarge" mb="s32">
        Criar uma conta
      </Text>
      <FormTextInput
        control={control}
        name="name"
        label="Nome da ONG"
        placeholder="Digite o nome da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="email"
        autoCapitalize="words"
        label="E-mail da ONG"
        placeholder="Digite o e-mail da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="companyRegistrationNumber"
        label="CNPJ da ONG"
        placeholder="Digite o CNPJ da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="purpose"
        label="Propósito da ONG"
        placeholder="Digite o propósito da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormPasswordInput
        control={control}
        name="password"
        label="Senha"
        placeholder="Digite sua senha"
        boxProps={{mb: 's20'}}
      />

      <FormPasswordInput
        control={control}
        name="confirmPassword"
        label="Confirmar senha"
        placeholder="Repita a senha"
        boxProps={{mb: 's48'}}
      />
      <Button
        disabled={!formState.isValid}
        onPress={handleSubmit(submitForm)}
        title="Criar uma conta"
      />
    </Screen>
  );
}
