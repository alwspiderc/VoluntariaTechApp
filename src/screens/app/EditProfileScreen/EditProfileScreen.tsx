import React from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Box, Button, FormTextInput, Screen, Text} from '@components';

import {EditProfileSchema, editProfileSchema} from './EditProfileSchema';

export function EditProfileScreen() {
  const {showToast} = useToastService();

  const {control, formState, handleSubmit} = useForm<EditProfileSchema>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      name: '',
      about: '',
    },
    mode: 'onChange',
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function submitForm(project: EditProfileSchema) {
    showToast({message: 'Projeto criado com sucesso', type: 'success'});
  }
  return (
    <Screen canGoBack>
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
          name="about"
          label="Sobre"
          placeholder="Escreva um pouco sobre você."
          multiline
          numberOfLines={10}
          style={{height: 200}}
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
