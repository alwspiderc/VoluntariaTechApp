import React from 'react';

import {useUserOngUpdate, useUserVolunteerUpdate} from '@domain';
import {UserTypeEnum} from '@enums';
import {zodResolver} from '@hookform/resolvers/zod';
import {useNavigation} from '@react-navigation/native';
import {useAuthCredentials, useToastService} from '@services';
import {useForm} from 'react-hook-form';

import {Box, Button, FormTextInput, Screen, Text} from '@components';
import {AppStackParamList} from '@routes';

import {
  editProfileOngSchema,
  EditProfileOngSchema,
  editProfileVolunteerSchema,
  EditProfileVolunteerSchema,
} from './EditProfileSchema';

export function EditProfileScreen({
  route,
}: {
  route: {params: AppStackParamList['EditProfileScreen']};
}) {
  const {authCredentials} = useAuthCredentials();
  const navigation = useNavigation();
  const {user} = route.params;
  const isOng = user && 'cnpj' in user;
  const {showToast} = useToastService();

  const handleSuccess = () => {
    showToast({message: 'Perfil editado com sucesso', type: 'success'});
    navigation.goBack();
  };

  const handleError = () => {
    showToast({message: 'Erro ao tentar editar perfil', type: 'error'});
  };

  const {isLoading: loadingOng, updateUserOng} = useUserOngUpdate({
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const {isLoading: loadingVolunteer, updateUserVolunteer} =
    useUserVolunteerUpdate({
      onSuccess: handleSuccess,
      onError: handleError,
    });

  const {control, formState, handleSubmit} = useForm<
    EditProfileOngSchema | EditProfileVolunteerSchema
  >({
    resolver: zodResolver(
      isOng ? editProfileOngSchema : editProfileVolunteerSchema,
    ),
    defaultValues: {
      name: user?.name,
      cnpj: isOng ? user.cnpj : undefined,
      linkImg: user?.linkImg,
      cpf: !isOng ? user?.cpf : undefined,
      skills: !isOng ? user?.skills : undefined,
      email: 'teste@teste.com',
      // about: '',
    },
    mode: 'onChange',
  });

  function submitForm(
    project: EditProfileOngSchema | EditProfileVolunteerSchema,
  ) {
    if (user?.id) {
      if (authCredentials?.userType === UserTypeEnum.ONG) {
        updateUserOng(String(user.id), project as EditProfileOngSchema);
      }
      if (authCredentials?.userType === UserTypeEnum.VOLUNTARY) {
        updateUserVolunteer(
          String(user.id),
          project as EditProfileVolunteerSchema,
        );
      }
    }
  }
  return (
    <Screen canGoBack>
      <Box>
        <Text preset="headingMedium" mb="s16">
          Editar Perfil
        </Text>

        <FormTextInput
          control={control}
          name="email"
          label="Email"
          placeholder="Digite o email"
          boxProps={{mb: 's20'}}
          disabled
        />

        <FormTextInput
          control={control}
          name="name"
          label="Nome"
          placeholder="Digite o nome do projeto"
          boxProps={{mb: 's20'}}
        />
        <FormTextInput
          control={control}
          name="linkImg"
          label="Link da imagem"
          placeholder="Digite o link da imagem"
          boxProps={{mb: 's20'}}
        />

        {isOng && (
          <FormTextInput
            control={control}
            name="cnpj"
            label="CNPJ"
            placeholder="Digite o CNPJ"
            boxProps={{mb: 's20'}}
          />
        )}

        {!isOng && (
          <>
            <FormTextInput
              control={control}
              name="cpf"
              label="CPF"
              placeholder="Digite o CPF"
              boxProps={{mb: 's20'}}
            />
            <FormTextInput
              control={control}
              name="skills"
              label="Habilidades"
              placeholder="Digite suas habilidades"
              boxProps={{mb: 's20'}}
            />
          </>
        )}

        {/* <FormTextInput
          control={control}
          name="about"
          label="Sobre"
          placeholder="Escreva um pouco sobre você."
          multiline
          numberOfLines={10}
          style={{height: 200}}
          boxProps={{mb: 's20'}}
        /> */}

        <Button
          disabled={!formState.isValid}
          loading={loadingVolunteer || loadingOng}
          title="Editar Perfil"
          onPress={handleSubmit(submitForm)}
        />
      </Box>
    </Screen>
  );
}
