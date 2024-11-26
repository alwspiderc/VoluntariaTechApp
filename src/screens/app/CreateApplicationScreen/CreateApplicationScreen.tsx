import React, {useEffect} from 'react';

import {useCreateApplicationVolunteer, useUserVolunteerGetById} from '@domain';
import {StatusApplicationEnum} from '@enums';
import {zodResolver} from '@hookform/resolvers/zod';
import {useAuthCredentials, useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Button, FormTextInput, Screen, Text} from '@components';
import {AppScreenProps} from '@routes';

import {
  createApplicationSchema,
  CreateApplicationSchema,
} from './CreateApplicationSchema';

export function CreateApplicationScreen({
  route,
  navigation,
}: AppScreenProps<'CreateApplicationScreen'>) {
  const {id} = useAuthCredentials();
  const {user} = useUserVolunteerGetById(id);
  const {id: projectId} = route.params;
  const {showToast} = useToastService();

  const {control, formState, handleSubmit, setValue} =
    useForm<CreateApplicationSchema>({
      resolver: zodResolver(createApplicationSchema),
      defaultValues: {
        voluntaryId: '',
        projectId: projectId,
        availability: '',
        description: '',
        status: StatusApplicationEnum.WAITING,
      },
      mode: 'onChange',
    });

  useEffect(() => {
    if (user?.id) {
      setValue('voluntaryId', user.id);
    }
  }, [user, setValue]);

  const {createApplication} = useCreateApplicationVolunteer({
    onSuccess: () => {
      showToast({message: 'Candidatura enviada com sucesso', type: 'success'});
      navigation.goBack();
    },
    onError: () => {
      showToast({message: 'Erro ao enviar candidatura', type: 'error'});
    },
  });

  function submitForm(application: CreateApplicationSchema) {
    createApplication(application);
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
        name="description"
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
