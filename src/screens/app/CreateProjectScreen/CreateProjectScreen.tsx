import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import {useOngProjectCreate} from '@domain';
import {zodResolver} from '@hookform/resolvers/zod';
import {useAuthCredentials, useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Box, Button, FormTextInput, Header, Screen, Text} from '@components';
import {AppTabScreenProps} from '@routes';

import {createProjectSchema, CreateProjectSchema} from './CreateProjectSchema';

export function CreateProjectScreen({
  navigation,
}: AppTabScreenProps<'CreateProjectScreen'>) {
  const {id} = useAuthCredentials();
  const {showToast} = useToastService();
  const {createOngProject} = useOngProjectCreate({
    onSuccess: () => {
      showToast({message: 'Projeto criado com sucesso', type: 'success'});
      reset();
      clearErrors();
      navigation.navigate('HomeScreen');
    },
    onError: () => {
      showToast({message: 'Erro ao criar projeto', type: 'error'});
    },
  });
  const {control, formState, handleSubmit, reset, clearErrors} =
    useForm<CreateProjectSchema>({
      resolver: zodResolver(createProjectSchema),
      defaultValues: {
        name: '',
        description: '',
        communityLink: '',
        deliveryDate: '',
        ongId: id,
      },
      mode: 'onChange',
    });

  function submitForm(project: CreateProjectSchema) {
    createOngProject(project);
  }

  return (
    <Screen scrollable style={$screen}>
      <Header />
      <Box mb="s24">
        <Text preset="headingMedium" mb="s16">
          Criar Novo projeto
        </Text>

        <FormTextInput
          control={control}
          name="name"
          label="Nome do projeto"
          placeholder="Digite o nome do projeto"
          boxProps={{mb: 's20'}}
        />

        <FormTextInput
          control={control}
          name="description"
          label="Decrição detalhada sobre o projeto"
          placeholder="Informe a descrição sobre o projeto"
          multiline
          numberOfLines={10}
          style={{height: 200}}
          boxProps={{mb: 's20'}}
        />

        <FormTextInput
          control={control}
          name="communityLink"
          label="Link da comunidade"
          placeholder="Cole o link da comunidade"
          boxProps={{mb: 's20'}}
        />
        <FormTextInput
          control={control}
          name="deliveryDate"
          label="Data de entrega"
          placeholder="Informe a data de entrega"
          boxProps={{mb: 's20'}}
        />
        <Button
          disabled={!formState.isValid}
          title="Criar projeto"
          onPress={handleSubmit(submitForm)}
        />
      </Box>
    </Screen>
  );
}
const $screen: StyleProp<ViewStyle> = {
  paddingTop: 0,
  paddingBottom: 0,
  paddingHorizontal: 24,
  flex: 1,
};
