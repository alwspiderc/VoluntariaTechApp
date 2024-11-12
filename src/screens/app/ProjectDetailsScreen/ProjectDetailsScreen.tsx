import React from 'react';

import {useToastService} from '@services';

import {Button, Screen, Text} from '@components';
import {AppScreenProps} from '@routes';

export function ProjectDetailsScreen({
  route,
}: AppScreenProps<'ProjectDetailsScreen'>) {
  const {showToast} = useToastService();

  const title = route.params.title;
  const details = route.params.details;

  function handleApply() {
    showToast({message: 'Candidatura enviada', type: 'success'});
  }

  return (
    <Screen canGoBack flex={1}>
      <Text preset="headingMedium" mb="s16">
        {title}
      </Text>
      <Text mb="s56">{details}</Text>

      <Button title="Me candidatar" preset="outline" onPress={handleApply} />
    </Screen>
  );
}
