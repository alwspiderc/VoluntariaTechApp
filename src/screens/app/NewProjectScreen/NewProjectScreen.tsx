import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import {zodResolver} from '@hookform/resolvers/zod';
import {useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Box, Button, FormTextInput, Header, Screen, Text} from '@components';

import {newProjectSchema, NewProjectSchema} from './NewProjectSchema';

export function NewProjectScreen() {
  const {showToast} = useToastService();

  const {control, formState, handleSubmit} = useForm<NewProjectSchema>({
    resolver: zodResolver(newProjectSchema),
    defaultValues: {
      name: '',
      description: '',
      linkCommunity: '',
    },
    mode: 'onChange',
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function submitForm(project: NewProjectSchema) {
    showToast({message: 'Projeto criado com sucesso', type: 'success'});
  }

  return (
    <Screen scrollable style={$screen}>
      <Header />
      <Box>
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
          name="linkCommunity"
          label="Link da comunidade"
          placeholder="Cole o link da comunidade"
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
