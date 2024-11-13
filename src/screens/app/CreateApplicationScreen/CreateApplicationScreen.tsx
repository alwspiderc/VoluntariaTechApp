import React from 'react';

import {useToastService} from '@services';

import {Button, Screen, Text, TextInput} from '@components';
import {AppScreenProps} from '@routes';

export function CreateApplicationScreen({}: AppScreenProps<'CreateApplicationScreen'>) {
  // const navigate = useNavigation();
  const {showToast} = useToastService();

  function handleCreateApplication() {
    showToast({message: 'Candidatura enviada com sucesso', type: 'success'});
  }

  return (
    <Screen canGoBack>
      <Text preset="headingMedium" mb="s16">
        Candidatar-se no projeto
      </Text>
      <TextInput
        label="Disponibilidade"
        placeholder="Informe sua disponibilidade para o projeto"
        boxProps={{mb: 's20'}}
      />
      <TextInput
        label="Por que você deseja participar?"
        placeholder="Digite a sua  motivação para participar do projeto"
        multiline
        numberOfLines={10}
        style={{height: 200}}
        boxProps={{mb: 's20'}}
      />

      <Button title="Enviar candidatura" onPress={handleCreateApplication} />
    </Screen>
  );
}
