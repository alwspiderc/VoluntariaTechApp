import React from 'react';

import {useOngProjectUpdate} from '@domain';
import {zodResolver} from '@hookform/resolvers/zod';
import {useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Button, FormTextInput, Screen, Text} from '@components';
import {AppStackParamList} from '@routes';

import {EditProjectSchema, editProjectSchema} from './EditProjectSchema';

export function EditProjectScreen({
  route,
  navigation,
}: {
  route: {params: AppStackParamList['EditProjectScreen']};
  navigation: any;
}) {
  const projectParam = route.params;
  const {showToast} = useToastService();

  const {control, formState, handleSubmit} = useForm<EditProjectSchema>({
    resolver: zodResolver(editProjectSchema),
    defaultValues: {
      name: projectParam.name,
      type: projectParam.type,
      description: projectParam.description,
      communityLink: projectParam.communityLink,
      deliveryDate: projectParam.deliveryDate,
      ongId: projectParam.ongId?.id,
    },
    mode: 'onChange',
  });

  const {updateProject} = useOngProjectUpdate({
    onSuccess: () => {
      showToast({message: 'Projeto criado com sucesso', type: 'success'});
      navigation.navigate('HomeScreen');
    },
    onError: () => {
      showToast({message: 'Erro ao criar projeto', type: 'error'});
    },
  });

  function submitForm(project: EditProjectSchema) {
    updateProject(projectParam.id, project);
  }
  return (
    <Screen canGoBack>
      <Text preset="headingMedium" mb="s16">
        Editar projeto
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
      <Button
        disabled={!formState.isValid}
        title="Editar projeto"
        onPress={handleSubmit(submitForm)}
      />
    </Screen>
  );
}
