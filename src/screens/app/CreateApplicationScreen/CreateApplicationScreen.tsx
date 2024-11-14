import React from 'react';

import {zodResolver} from '@hookform/resolvers/zod';
import {useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Button, FormTextInput, Screen, Text} from '@components';
import {AppScreenProps} from '@routes';

import {
  createApplicationSchema,
  CreateApplicationSchema,
} from './CreateApplicationSchema';

export function CreateApplicationScreen({}: AppScreenProps<'CreateApplicationScreen'>) {
  const {showToast} = useToastService();

  const {control, formState, handleSubmit} = useForm<CreateApplicationSchema>({
    resolver: zodResolver(createApplicationSchema),
    defaultValues: {
      availability: '',
      motivation: '',
    },
    mode: 'onChange',
  });

  function submitForm() {
    showToast({message: 'Candidatura enviada com sucesso', type: 'success'});
  }

  return (
    <Screen canGoBack>
      <Text preset="headingMedium" mb="s16">
        Candidatar-se no projeto
      </Text>
      <FormTextInput
        control={control}
        name="availability"
        label="Disponibilidade"
        placeholder="Informe sua disponibilidade"
        boxProps={{mb: 's20'}}
      />
      <FormTextInput
        control={control}
        name="motivation"
        label="Por que você deseja participar do projeto?"
        placeholder="Informe sua disponibilidade"
        multiline
        numberOfLines={10}
        style={{height: 200}}
        boxProps={{mb: 's40'}}
      />
      <Button
        disabled={!formState.isValid}
        title="Enviar candidatura"
        onPress={handleSubmit(submitForm)}
      />
    </Screen>
  );
}
