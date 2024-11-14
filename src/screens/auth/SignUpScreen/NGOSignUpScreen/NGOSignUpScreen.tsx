import React from 'react';

import {useAuthSignUpOng} from '@domain';
import {UserTypeEnum} from '@enums';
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

import {ngoSignUpSchema, NGOSignUpSchema} from './NGOSignUpSchema';

export function NGOSignUpScreen({
  navigation,
}: AuthScreenProps<'NGOSignUpScreen'>) {
  const {showToast} = useToastService();
  const {signUp, isLoading} = useAuthSignUpOng({
    onSuccess: () => {
      showToast({message: 'Conta criada com sucesso', type: 'success'});
      navigation.navigate('LoginScreen');
    },
    onError: () => {
      showToast({
        message:
          'Erro ao tentar criar conta, verifique que seu CNPJ já está cadastrado.',
        type: 'error',
      });
      navigation.navigate('LoginScreen');
    },
  });
  const {control, formState, handleSubmit} = useForm<NGOSignUpSchema>({
    resolver: zodResolver(ngoSignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      cnpj: '',
      linkImg: '',
      password: '',
      confirmPassword: '',
      userType: UserTypeEnum.ONG,
    },
    mode: 'onChange',
  });

  function submitForm(formValues: NGOSignUpSchema) {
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
        label="Nome da ONG"
        placeholder="Digite o nome da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="email"
        label="E-mail da ONG"
        placeholder="Digite o e-mail da ONG"
        boxProps={{mb: 's20'}}
      />

      <FormTextInput
        control={control}
        name="cnpj"
        label="CNPJ da ONG"
        placeholder="Digite o CNPJ da ONG"
        boxProps={{mb: 's20'}}
      />
      <FormTextInput
        control={control}
        name="linkImg"
        label="Link da logo da ONG"
        placeholder="Cole aqui o link da logo da ONG"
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
        loading={isLoading}
        disabled={!formState.isValid}
        onPress={handleSubmit(submitForm)}
        title="Criar uma conta"
      />
    </Screen>
  );
}
