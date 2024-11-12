import React from 'react';

import {useToastService} from '@services';

import {Button, Screen, Text, TextInput} from '@components';

export function CreateApplicationScreen() {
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
        label="Profissão"
        placeholder="Digite o nome do projeto"
        boxProps={{mb: 's20'}}
      />
      <TextInput
        label="Por que você deseja participar?"
        placeholder="Digite o motivo"
        multiline
        numberOfLines={10}
        style={{height: 200}}
        boxProps={{mb: 's20'}}
      />

      <Button title="Enviar candidatura" onPress={handleCreateApplication} />
    </Screen>
  );
}
