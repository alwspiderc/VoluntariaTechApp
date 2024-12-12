import React, {useEffect} from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import {useOngProjectCreate, useUserOngGetById} from '@domain';
import {zodResolver} from '@hookform/resolvers/zod';
import {useAuthCredentials, useToastService} from '@services';
import {formatDate} from '@utils';
import {useForm} from 'react-hook-form';

import {Box, Button, FormTextInput, Header, Screen, Text} from '@components';
import {AppTabScreenProps} from '@routes';

import {createProjectSchema, CreateProjectSchema} from './CreateProjectSchema';

export function CreateProjectScreen({
  navigation,
}: AppTabScreenProps<'CreateProjectScreen'>) {
  const {id} = useAuthCredentials();
  const {ongId} = useUserOngGetById(id);

  const {showToast} = useToastService();
  const {createOngProject} = useOngProjectCreate({
    onSuccess: () => {
      showToast({message: 'Projeto criado com sucesso', type: 'success'});
      reset();
      navigation.navigate('HomeScreen');
    },
    onError: () => {
      showToast({message: 'Erro ao criar projeto', type: 'error'});
    },
  });

  const {control, formState, handleSubmit, reset, setValue} =
    useForm<CreateProjectSchema>({
      resolver: zodResolver(createProjectSchema),
      defaultValues: {
        name: '',
        description: '',
        communityLink: '',
        deliveryDate: '',
        type: '',
        ongId: ongId,
      },
      mode: 'onChange',
    });

  const {isValid} = formState;

  useEffect(() => {
    if (ongId) {
      setValue('ongId', ongId);
    }
  }, [ongId, setValue]);

  function submitForm(project: CreateProjectSchema) {
    console.log(project.deliveryDate);
    console.log(formatDate(project.deliveryDate));
    project.deliveryDate = formatDate(
      project.deliveryDate,
    ) as unknown as string;
    console.log(project);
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
          name="type"
          label="Tipo do projeto"
          placeholder="Digite o tipo do projeto"
          boxProps={{mb: 's20'}}
        />

        <FormTextInput
          control={control}
          name="description"
          label="Decrição detalhada sobre o projeto"
          placeholder="Informe a descrição do projeto"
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
          formatText={true}
        />
        <Button
          disabled={!isValid}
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
