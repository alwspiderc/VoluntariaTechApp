import React from 'react';

import {useAuthSignUpVolunteer} from '@domain';
import {zodResolver} from '@hookform/resolvers/zod';
import {useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {
  Button,
  FormPasswordInput,
  FormTextInput,
  Screen,
  Text,
} from '@components';
import {AuthScreenProps} from '@routes';

import {
  volunteerSignUpSchema,
  VolunteerSignUpSchema,
} from './VolunteerSignUpSchema';

export function VolunteerSignUpScreen({
  navigation,
}: AuthScreenProps<'VolunteerSignUpScreen'>) {
  const {showToast} = useToastService();
  const {signUp, isLoading} = useAuthSignUpVolunteer({
    onSuccess: () => {
      showToast({message: 'Conta criada com sucesso', type: 'success'});
      navigation.navigate('LoginScreen');
    },
    onError: () => {
      showToast({
        message:
          'Erro ao tentar criar conta, verifique que seu CPF já está cadastrado.',
        type: 'error',
      });
      navigation.navigate('LoginScreen');
    },
  });

  const {control, formState, handleSubmit} = useForm<VolunteerSignUpSchema>({
    resolver: zodResolver(volunteerSignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      cpf: '',
      skills: '',
      availability: '',
      linkImg: '',

      preferences: '',
      password: '',
      passwordConfirmation: '',
      userType: 'volunter',
    },
    mode: 'onChange',
  });

  function submitForm(formValues: VolunteerSignUpSchema) {
    signUp(formValues);
  }

  return (
    <Screen canGoBack scrollable>
      <Text preset="headingLarge" mb="s32">
        Criar uma conta
      </Text>

      <FormTextInput
        control={control}
        name="name"
        autoCapitalize="words"
        label="Nome completo"
        placeholder="Digite seu nome completo"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="email"
        label="E-mail"
        placeholder="Digite seu e-mail"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="cpf"
        label="CPF"
        placeholder="Digite seu CPF"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="skills"
        label="Habilidades"
        placeholder="Digite suas habilidades com tecnologia"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="availability"
        label="Disponibilidade"
        placeholder="Digite sua disponibilidade durante a semana"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="linkImg"
        label="Link de uma imagem sua"
        placeholder="Digite o link da sua imagem"
        boxProps={{mb: 's20'}}
      />
      <FormTextInput
        control={control}
        name="preferences"
        label="Informe sua preferência de projetos que gostaria de participar"
        placeholder="Digite suas preferências"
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
        name="passwordConfirmation"
        label="Confirme sua senha"
        placeholder="Confirme sua senha"
        boxProps={{mb: 's48'}}
      />
      <Button
        loading={isLoading}
        disabled={!formState.isValid}
        onPress={handleSubmit(submitForm)}
        title="Criar uma conta"
      />
    </Screen>
  );
}
